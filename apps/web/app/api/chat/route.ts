import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@gravity/database"
import { OpenRouterClient } from "@gravity/core"
import { mcpServer } from "@/lib/mcp"

const aiClient = new OpenRouterClient(
  process.env.OPENROUTER_API_KEY!,
  process.env.DEFAULT_AI_MODEL || "deepseek/deepseek-r1-0528:free"
)

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { message, conversationId } = await req.json()

    // Get or create conversation
    let conversation = conversationId
      ? await prisma.conversation.findUnique({
          where: { id: conversationId },
          include: { messages: { orderBy: { createdAt: "asc" } } },
        })
      : null

    if (!conversation) {
      conversation = await prisma.conversation.create({
        data: {
          userId: session.user.id,
          title: message.slice(0, 50) + (message.length > 50 ? "..." : ""),
        },
        include: { messages: true },
      })
    }

    // Save user message
    await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: "USER",
        content: message,
        contentType: "TEXT",
      },
    })

    // Get MCP tool definitions for the AI
    const mcpTools = mcpServer.getToolDefinitions()

    // Prepare messages for AI
    const systemMessage = {
      role: "system" as const,
      content: `You are Gravity, an AI assistant specialized in Starknet blockchain operations.

You can help users with:
- Minting NFTs (use mint_nft tool)
- Sending tokens (use create_transaction tool)
- Checking wallet balances (use get_balance tool)
- Getting transaction history
- Answering blockchain questions

Available tools:
${mcpTools.map((tool) => `- ${tool.name}: ${tool.description}`).join("\n")}

When users want to perform actions, analyze their intent and use appropriate tools.
Always confirm before executing transactions.`,
    }

    const messages = [
      systemMessage,
      ...conversation.messages.map((msg: any) => ({
        role: msg.role.toLowerCase() as "user" | "assistant",
        content: msg.content,
      })),
      { role: "user" as const, content: message },
    ]

    // Call AI with tools
    const aiResponse = await aiClient.chatCompletionWithTools(messages, mcpTools)
    
    let actionData: any = null

    // Handle tool calls
    if (aiResponse.toolCalls && aiResponse.toolCalls.length > 0) {
      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        include: { custodialWallet: true },
      })

      for (const toolCall of aiResponse.toolCalls) {
        const result = await mcpServer.executeTool(
          toolCall.name,
          toolCall.arguments,
          {
            userId: session.user.id,
            walletAddress: user?.custodialWallet?.walletAddress,
          }
        )

        if (result.success) {
          switch (toolCall.name) {
            case "get_balance":
              actionData = {
                type: "GET_BALANCE",
                title: "Wallet Balance",
                description: `Balance for ${result.data.address}`,
                data: result.data,
                status: "COMPLETED",
              }
              break
            case "create_transaction":
              actionData = {
                type: "SEND_TRANSACTION",
                title: "Send Transaction",
                description: "Transfer tokens on Starknet",
                data: result.data.preview,
                status: "PENDING",
              }
              break
            case "mint_nft":
              actionData = {
                type: "MINT_NFT",
                title: "Mint NFT",
                description: "Create a new NFT on Starknet",
                data: {
                  name: toolCall.arguments.name,
                  description: toolCall.arguments.description,
                  imageUrl: toolCall.arguments.imageUrl,
                },
                status: "PENDING",
              }
              break
          }
        }
      }
    }

    // Save AI response
    const aiMessage = await prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: "ASSISTANT",
        content: aiResponse.content,
        contentType: "TEXT",
        actionType: actionData?.type,
        actionData: actionData?.data,
        actionStatus: actionData?.status,
      },
    })

    return NextResponse.json({
      message: aiMessage,
      conversationId: conversation.id,
      action: actionData,
    })
  } catch (error: any) {
    console.error("Chat API error:", error)
    return NextResponse.json(
      { error: error.message || "Failed to process message" },
      { status: 500 }
    )
  }
}
