import { Bot } from "grammy"
import { prisma } from "@gravity/database"
import { getExplorerUrl, getAccountExplorerUrl } from "@gravity/starknet"

export function setupCommandHandlers(bot: Bot) {
  // Start command
  bot.command("start", async (ctx) => {
    const user = (ctx as any).user
    
    await ctx.reply(
      `🚀 Welcome to Gravity AI!\n\n` +
      `I'm your blockchain assistant on Starknet. I can help you:\n\n` +
      `• 💰 Check wallet balances\n` +
      `• 💸 Send tokens\n` +
      `• 🎨 Mint NFTs\n` +
      `• 📊 View transaction history\n` +
      `• 💬 Answer blockchain questions\n\n` +
      `Your wallet has been automatically created:\n` +
      `<code>${user.custodialWallet?.walletAddress || "Not created yet"}</code>\n\n` +
      `Just chat with me naturally or use /help to see all commands!`,
      { parse_mode: "HTML" }
    )
  })

  // Help command
  bot.command("help", async (ctx) => {
    await ctx.reply(
      `📖 <b>Available Commands:</b>\n\n` +
      `/start - Start the bot and create wallet\n` +
      `/help - Show this help message\n` +
      `/wallet - Show your wallet details\n` +
      `/balance - Check your wallet balance\n` +
      `/history - View transaction history\n` +
      `/ai_model - Change AI model\n\n` +
      `<b>Natural Language Examples:</b>\n` +
      `• "Check my balance"\n` +
      `• "Send 10 STRK to 0x123..."\n` +
      `• "Mint an NFT of a cyberpunk cat"\n` +
      `• "What's Starknet?"`,
      { parse_mode: "HTML" }
    )
  })

  // Wallet command
  bot.command("wallet", async (ctx) => {
    const user = (ctx as any).user
    const wallet = user?.custodialWallet

    if (!wallet) {
      return ctx.reply("❌ Wallet not found. Please restart with /start")
    }

    await ctx.reply(
      `👛 <b>Your Wallet</b>\n\n` +
      `<b>Address:</b>\n<code>${wallet.walletAddress}</code>\n\n` +
      `<b>Balance:</b> ${wallet.balance || "0"} STRK\n\n` +
      `<a href="${getAccountExplorerUrl(wallet.walletAddress)}">View on Explorer</a>`,
      { parse_mode: "HTML", disable_web_page_preview: true }
    )
  })

  // Balance command
  bot.command("balance", async (ctx) => {
    const user = (ctx as any).user
    const wallet = user?.custodialWallet

    if (!wallet) {
      return ctx.reply("❌ Wallet not found. Please restart with /start")
    }

    // Get MCP result
    const mcp = (ctx as any).mcp
    const result = await mcp.executeTool(
      "get_balance",
      { address: wallet.walletAddress },
      { userId: user.id, walletAddress: wallet.walletAddress }
    )

    if (result.success) {
      await ctx.reply(
        `💰 <b>Your Balance</b>\n\n` +
        `${result.data.balance} ${result.data.token}\n` +
        `<code>${wallet.walletAddress}</code>`,
        { parse_mode: "HTML" }
      )
    } else {
      await ctx.reply(`❌ Error: ${result.error}`)
    }
  })

  // History command
  bot.command("history", async (ctx) => {
    const user = (ctx as any).user

    const transactions = await prisma.transaction.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 10,
    })

    if (transactions.length === 0) {
      return ctx.reply("📭 No transactions yet.")
    }

    const historyText = transactions
      .map((tx: any, i: number) => {
        const icon = tx.type === "NFT_MINT" ? "🎨" : "💸"
        const status = tx.status === "CONFIRMED" ? "✅" : tx.status === "FAILED" ? "❌" : "⏳"
        return `${i + 1}. ${icon} ${tx.type} ${status}\n` +
          `   Amount: ${tx.amount || "N/A"} ${tx.tokenSymbol || ""}\n` +
          `   ${tx.hash ? `<a href="${getExplorerUrl(tx.hash)}">View</a>` : "Pending"}`
      })
      .join("\n\n")

    await ctx.reply(`📊 <b>Recent Transactions</b>\n\n${historyText}`, {
      parse_mode: "HTML",
      disable_web_page_preview: true,
    })
  })

  // AI Model command
  bot.command("ai_model", async (ctx) => {
    const models = [
      ["anthropic/claude-3.5-sonnet", "Claude 3.5 Sonnet"],
      ["openai/gpt-4o", "GPT-4o"],
      ["meta-llama/llama-3.3-70b-instruct", "Llama 3.3 70B"],
      ["deepseek/deepseek-chat", "DeepSeek Chat"],
    ]

    const keyboard = models.map(([id, name]) => [
      { text: name, callback_data: `model:${id}` },
    ])

    await ctx.reply("🤖 Select AI Model:", {
      reply_markup: { inline_keyboard: keyboard },
    })
  })
}
