// Re-export MCP server and tools for web app
import { MCPServer, MCPTool } from "@gravity/core"
import { prisma } from "@gravity/database"

// Create MCP server instance
const mcpServer = new MCPServer()

// Tool: Get Wallet Balance
const getBalanceTool: MCPTool = {
  name: "get_balance",
  description: "Get the balance of a Starknet wallet address",
  parameters: {
    type: "object",
    properties: {
      address: {
        type: "string",
        description: "The Starknet wallet address to check",
      },
      token: {
        type: "string",
        description: "Token symbol (default: STRK)",
        default: "STRK",
      },
    },
    required: ["address"],
  },
  handler: async (params: any, context: any) => {
    const wallet = await prisma.custodialWallet.findFirst({
      where: { userId: context.userId },
    })
    
    return {
      address: params.address,
      balance: wallet?.balance || "0",
      token: params.token || "STRK",
    }
  },
}

// Tool: Create Transaction
const createTransactionTool: MCPTool = {
  name: "create_transaction",
  description: "Create a Starknet transaction (transfer, approve, etc.)",
  parameters: {
    type: "object",
    properties: {
      to: {
        type: "string",
        description: "Recipient address",
      },
      amount: {
        type: "string",
        description: "Amount to send",
      },
      token: {
        type: "string",
        description: "Token address or symbol",
        default: "STRK",
      },
    },
    required: ["to", "amount"],
  },
  handler: async (params: any, context: any) => {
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
        estimatedGas: "0.001",
      },
    }
  },
}

// Tool: Mint NFT
const mintNFTTool: MCPTool = {
  name: "mint_nft",
  description: "Mint an NFT on Starknet",
  parameters: {
    type: "object",
    properties: {
      name: {
        type: "string",
        description: "NFT name",
      },
      description: {
        type: "string",
        description: "NFT description",
      },
      imageUrl: {
        type: "string",
        description: "URL to the NFT image",
      },
    },
    required: ["name", "description", "imageUrl"],
  },
  handler: async (params: any, context: any) => {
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
      status: "AWAITING_SIGNATURE",
      preview: {
        name: params.name,
        description: params.description,
        imageUrl: params.imageUrl,
        estimatedGas: "0.005",
      },
    }
  },
}

// Tool: Get Transaction History
const getTransactionHistoryTool: MCPTool = {
  name: "get_transaction_history",
  description: "Get the transaction history for the user",
  parameters: {
    type: "object",
    properties: {
      limit: {
        type: "number",
        description: "Number of transactions to return",
        default: 10,
      },
    },
  },
  handler: async (params: any, context: any) => {
    const transactions = await prisma.transaction.findMany({
      where: { userId: context.userId },
      orderBy: { createdAt: "desc" },
      take: params.limit || 10,
    })

    return {
      transactions: transactions.map((tx: any) => ({
        id: tx.id,
        type: tx.type,
        status: tx.status,
        hash: tx.hash,
        amount: tx.amount,
        tokenSymbol: tx.tokenSymbol,
        fromAddress: tx.fromAddress,
        toAddress: tx.toAddress,
        createdAt: tx.createdAt,
      })),
    }
  },
}

// Register all tools
mcpServer.registerTool(getBalanceTool)
mcpServer.registerTool(createTransactionTool)
mcpServer.registerTool(mintNFTTool)
mcpServer.registerTool(getTransactionHistoryTool)

export { mcpServer }
