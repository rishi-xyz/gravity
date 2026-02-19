import { bot } from "./bot/index.js"

async function main() {
  console.log("🚀 Starting Gravity Telegram Bot...")

  // Start the bot
  await bot.start({
    onStart: (botInfo) => {
      console.log(`✅ Bot started: @${botInfo.username}`)
      console.log(`🤖 AI Model: ${process.env.DEFAULT_AI_MODEL || "anthropic/claude-3.5-sonnet"}`)
      console.log(`⛓️  Network: ${process.env.STARKNET_NETWORK || "sepolia"}`)
    },
  })
}

main().catch((error) => {
  console.error("❌ Failed to start bot:", error)
  process.exit(1)
})
