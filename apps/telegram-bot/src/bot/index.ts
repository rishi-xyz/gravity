import { Bot, Context } from "grammy"
import { config } from "../config/env.js"
import { prisma } from "@gravity/database"
import { OpenRouterClient, MCPServer } from "@gravity/core"
import { generateStarknetWallet, encryptPrivateKey } from "@gravity/starknet"
import { setupCommandHandlers } from "./commands.js"
import { setupMessageHandlers } from "./messages.js"

// Initialize AI client
const aiClient = new OpenRouterClient(config.OPENROUTER_API_KEY, config.DEFAULT_AI_MODEL)

// Initialize MCP Server for blockchain operations
const mcpServer = new MCPServer()

// Register MCP tools
mcpServer.registerTool({
  name: "get_balance",
  description: "Get the balance of a Starknet wallet address",
  parameters: {
    type: "object",
    properties: {
      address: { type: "string", description: "The Starknet wallet address" },
      token: { type: "string", default: "STRK" },
    },
    required: ["address"],
  },
  handler: async (params, context) => {
    // Get balance from database or blockchain
    const wallet = await prisma.custodialWallet.findFirst({
      where: { userId: context.userId },
    })
    
    return {
      address: params.address,
      balance: wallet?.balance || "0",
      token: params.token || "STRK",
    }
  },
})

mcpServer.registerTool({
  name: "create_transaction",
  description: "Create a token transfer transaction",
  parameters: {
    type: "object",
    properties: {
      to: { type: "string", description: "Recipient address" },
      amount: { type: "string", description: "Amount to send" },
      token: { type: "string", default: "STRK" },
    },
    required: ["to", "amount"],
  },
  handler: async (params, context) => {
    const transaction = await prisma.transaction.create({
      data: {
        userId: context.userId,
        type: "TRANSFER",
        status: "AWAITING_SIGNATURE",
        amount: params.amount,
        tokenSymbol: params.token,
        fromAddress: context.walletAddress || "",
        toAddress: params.to,
        mcpToolId: "create_transaction",
        mcpParameters: params,
      },
    })

    return {
      transactionId: transaction.id,
      status: "AWAITING_SIGNATURE",
      preview: {
        from: context.walletAddress,
        to: params.to,
        amount: params.amount,
        token: params.token || "STRK",
      },
    }
  },
})

mcpServer.registerTool({
  name: "mint_nft",
  description: "Mint an NFT on Starknet",
  parameters: {
    type: "object",
    properties: {
      name: { type: "string" },
      description: { type: "string" },
      imageUrl: { type: "string" },
    },
    required: ["name", "description", "imageUrl"],
  },
  handler: async (params, context) => {
    const nft = await prisma.nFT.create({
      data: {
        userId: context.userId,
        name: params.name,
        description: params.description,
        imageUrl: params.imageUrl,
        mintStatus: "PENDING",
      },
    })

    const transaction = await prisma.transaction.create({
      data: {
        userId: context.userId,
        type: "NFT_MINT",
        status: "AWAITING_SIGNATURE",
        fromAddress: context.walletAddress || "",
        mcpToolId: "mint_nft",
        mcpParameters: { ...params, nftId: nft.id },
      },
    })

    return {
      nftId: nft.id,
      transactionId: transaction.id,
      status: "PENDING",
    }
  },
})

// Create bot
export const bot = new Bot(config.TELEGRAM_BOT_TOKEN)

// Extend context with services
export interface GravityContext extends Context {
  ai: OpenRouterClient
  mcp: MCPServer
  prisma: typeof prisma
  user: any | null
}

// Middleware to extend context
bot.use(async (ctx, next) => {
  ;(ctx as any).ai = aiClient
  ;(ctx as any).mcp = mcpServer
  ;(ctx as any).prisma = prisma

  // Get or create user
  if (ctx.from) {
    const telegramId = ctx.from.id.toString()
    let user = await prisma.user.findUnique({
      where: { email: `telegram:${telegramId}@gravity.local` },
      include: { custodialWallet: true },
    })

    // Auto-create user and wallet if not exists
    if (!user) {
      const wallet = generateStarknetWallet()
      const encryptedPrivateKey = encryptPrivateKey(
        wallet.privateKey,
        config.ENCRYPTION_KEY
      )

      user = await prisma.user.create({
        data: {
          email: `telegram:${telegramId}@gravity.local`,
          name: ctx.from.first_name || `User_${telegramId}`,
          custodialWallet: {
            create: {
              walletAddress: wallet.address,
              encryptedPrivateKey,
              publicKey: wallet.publicKey,
            },
          },
        },
        include: { custodialWallet: true },
      })

      console.log(`✅ Created new user: ${user.id} with wallet: ${wallet.address}`)
    }

    ;(ctx as any).user = user
  }

  await next()
})

// Setup handlers
setupCommandHandlers(bot)
setupMessageHandlers(bot)

// Error handling
bot.catch((err) => {
  console.error("Bot error:", err)
})
