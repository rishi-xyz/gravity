import "dotenv/config"
import { z } from "zod"

const envSchema = z.object({
  // Required
  TELEGRAM_BOT_TOKEN: z.string().min(1, "TELEGRAM_BOT_TOKEN is required"),
  OPENROUTER_API_KEY: z.string().min(1, "OPENROUTER_API_KEY is required"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  ENCRYPTION_KEY: z.string().min(32, "ENCRYPTION_KEY must be at least 32 characters"),

  // Optional with defaults
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  STARKNET_RPC_URL: z.string().default("https://starknet-sepolia.infura.io/v3/YOUR_INFURA_KEY"),
  STARKNET_NETWORK: z.enum(["mainnet", "sepolia"]).default("sepolia"),
  DEFAULT_AI_MODEL: z.string().default("anthropic/claude-3.5-sonnet"),
  MAX_CONVERSATION_HISTORY: z.string().default("20"),
  
  // Optional (for production)
  PINATA_API_KEY: z.string().optional(),
  PINATA_SECRET_KEY: z.string().optional(),
  NFT_CONTRACT_ADDRESS: z.string().optional(),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  console.error("❌ Invalid environment variables:")
  parsed.error.issues.forEach((issue) => {
    console.error(`  - ${issue.path.join(".")}: ${issue.message}`)
  })
  process.exit(1)
}

export const config = parsed.data
