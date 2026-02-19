import { Bot } from "grammy"
import { config } from "../config/env.js"
import { prisma } from "@gravity/database"
import type { Message } from "@gravity/core"

// Store conversation history in memory (use Redis in production)
const conversationHistory = new Map<string, Message[]>()

export function setupMessageHandlers(bot: Bot) {
  // Handle text messages
  bot.on("message:text", async (ctx) => {
    const user = (ctx as any).user
    const ai = (ctx as any).ai
    const mcp = (ctx as any).mcp
    const text = ctx.message.text

    if (!user) {
      return ctx.reply("❌ Please start the bot with /start")
    }

    // Show typing indicator
    await ctx.replyWithChatAction("typing")

    // Get or initialize conversation history
    const userId = user.id
    if (!conversationHistory.has(userId)) {
      conversationHistory.set(userId, [])
    }
    const history = conversationHistory.get(userId)!

    // Add user message to history
    history.push({ role: "user", content: text })

    // Get MCP tool definitions
    const tools = mcp.getToolDefinitions()

    // Prepare system message with context
    const systemMessage: Message = {
      role: "system",
      content: `You are Gravity, an AI assistant specialized in Starknet blockchain operations.

You can help users with:
- Minting NFTs (use mint_nft tool)
- Sending tokens (use create_transaction tool)
- Checking wallet balances (use get_balance tool)
- Getting transaction history
- Answering blockchain questions

User wallet address: ${user.custodialWallet?.walletAddress || "Not available"}

Available tools:
${tools.map((t: any) => `- ${t.name}: ${t.description}`).join("\n")}

When users want to perform actions, analyze their intent and use appropriate tools.
Always confirm before executing transactions. Be concise in responses.`,
    }

    // Call AI with tool support
    try {
      const aiResponse = await ai.chatCompletionWithTools(
        [systemMessage, ...history.slice(-config.MAX_CONVERSATION_HISTORY)],
        tools
      )

      // Handle tool calls if present
      if (aiResponse.toolCalls && aiResponse.toolCalls.length > 0) {
        for (const toolCall of aiResponse.toolCalls) {
          const result = await mcp.executeTool(
            toolCall.name,
            toolCall.arguments,
            {
              userId: user.id,
              walletAddress: user.custodialWallet?.walletAddress,
            }
          )

          if (result.success) {
            // Add tool result to conversation
            history.push({
              role: "assistant",
              content: `Tool ${toolCall.name} executed successfully: ${JSON.stringify(result.data)}`,
            })

            // Format response based on tool
            let response = ""
            switch (toolCall.name) {
              case "get_balance":
                response = `💰 Your balance: ${result.data.balance} ${result.data.token}`
                break
              case "create_transaction":
                response = `💸 Transaction created!\nFrom: ${result.data.preview.from}\nTo: ${result.data.preview.to}\nAmount: ${result.data.preview.amount} ${result.data.preview.token}\n\nPlease confirm in your wallet.`
                break
              case "mint_nft":
                response = `🎨 NFT minting initiated!\nName: ${toolCall.arguments.name}\nStatus: Pending confirmation`
                break
              default:
                response = `✅ Action completed: ${toolCall.name}`
            }

            await ctx.reply(response, { parse_mode: "HTML" })
          } else {
            await ctx.reply(`❌ Error: ${result.error}`)
          }
        }
      } else {
        // Regular chat response
        history.push({ role: "assistant", content: aiResponse.content })
        await ctx.reply(aiResponse.content, { parse_mode: "HTML" })
      }

      // Trim history to max size
      if (history.length > parseInt(config.MAX_CONVERSATION_HISTORY) * 2) {
        const newHistory = history.slice(-parseInt(config.MAX_CONVERSATION_HISTORY) * 2)
        conversationHistory.set(userId, newHistory)
      }
    } catch (error: any) {
      console.error("AI error:", error)
      await ctx.reply("❌ Sorry, I encountered an error. Please try again.")
    }
  })

  // Handle callback queries (for inline keyboards)
  bot.on("callback_query", async (ctx) => {
    const data = ctx.callbackQuery.data
    const ai = (ctx as any).ai

    if (data?.startsWith("model:")) {
      const modelId = data.replace("model:", "")
      ai.setDefaultModel(modelId)
      await ctx.editMessageText(`✅ AI model changed to: ${modelId}`)
      await ctx.answerCallbackQuery()
    }
  })

  // Handle voice messages
  bot.on("message:voice", async (ctx) => {
    await ctx.reply("🎤 Voice messages are not supported yet. Please type your message!")
  })
}
