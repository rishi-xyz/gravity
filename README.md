# Gravity Monorepo

AI-powered blockchain assistant on Starknet - Web, Telegram, and extensible MCP tools.

## 🏗️ Architecture

```
gravity/
├── apps/
│   ├── web/              # Next.js web application
│   └── telegram-bot/     # Telegram bot
├── packages/
│   ├── core/             # AI (OpenRouter) + MCP server + tools
│   ├── database/         # Prisma schema + client
│   └── starknet/         # Wallet + blockchain utilities
└── package.json          # Root workspace config
```

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- pnpm 9+
- PostgreSQL database
- OpenRouter API key
- Telegram Bot Token (for bot)

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Setup Environment

```bash
# Copy and edit environment files
cp apps/web/.env.example apps/web/.env
cp apps/telegram-bot/.env.example apps/telegram-bot/.env
```

### 3. Setup Database

```bash
# Generate Prisma client
pnpm db:generate

# Push schema to database
pnpm db:push
```

### 4. Run Applications

```bash
# Run web app
pnpm dev --filter @gravity/web

# Run telegram bot
pnpm dev --filter @gravity/telegram-bot

# Or run all
pnpm dev
```

## 📦 Packages

### @gravity/core

Reusable AI and MCP tools for any bot/framework:

```typescript
import { OpenRouterClient, MCPServer } from "@gravity/core"

const ai = new OpenRouterClient(apiKey, "anthropic/claude-3.5-sonnet")
const mcp = new MCPServer()

// Register tools
mcp.registerTool({
  name: "my_tool",
  description: "Does something",
  parameters: { type: "object", properties: {} },
  handler: async (params, context) => {
    return { result: "done" }
  },
})

// Use AI with tools
const response = await ai.chatCompletionWithTools(messages, mcp.getToolDefinitions())
```

### @gravity/database

Database schema and Prisma client:

```typescript
import { prisma } from "@gravity/database"

const user = await prisma.user.findUnique({ where: { id: userId } })
```

### @gravity/starknet

Starknet utilities:

```typescript
import { generateStarknetWallet, getExplorerUrl } from "@gravity/starknet"

const wallet = generateStarknetWallet()
console.log(wallet.address)
```

## 🤖 Using with Other Bots (OpenClaw, Moltbots, etc.)

The `@gravity/core` package is designed to work with any bot framework:

```typescript
import { OpenRouterClient, MCPServer } from "@gravity/core"
import { prisma } from "@gravity/database"

// Initialize services
const ai = new OpenRouterClient(process.env.OPENROUTER_API_KEY!)
const mcp = new MCPServer()

// Register blockchain tools
mcp.registerTool({
  name: "get_balance",
  description: "Get wallet balance",
  parameters: {
    type: "object",
    properties: {
      address: { type: "string" }
    },
    required: ["address"]
  },
  handler: async (params, context) => {
    // Your implementation
    return { balance: "100.5" }
  }
})

// Use in your bot
async function handleMessage(message: string, userId: string) {
  const tools = mcp.getToolDefinitions()
  const response = await ai.chatCompletionWithTools(
    [{ role: "user", content: message }],
    tools
  )
  
  if (response.toolCalls) {
    for (const call of response.toolCalls) {
      const result = await mcp.executeTool(call.name, call.arguments, { userId })
      // Handle result
    }
  }
  
  return response.content
}
```

## 🤖 Telegram Bot Setup

1. Create a bot with [@BotFather](https://t.me/botfather)
2. Copy the bot token
3. Add to `apps/telegram-bot/.env`
4. Users just start the bot with `/start` - wallet auto-created!

## 📝 Environment Variables

### Required for All

- `DATABASE_URL` - PostgreSQL connection string
- `OPENROUTER_API_KEY` - Get from [openrouter.ai](https://openrouter.ai/keys)
- `ENCRYPTION_KEY` - 32+ character key for wallet encryption

### Web App Only

- `NEXTAUTH_SECRET` - NextAuth.js secret
- `NEXTAUTH_URL` - Your app URL

### Telegram Bot Only

- `TELEGRAM_BOT_TOKEN` - From @BotFather

## 🔧 Available Scripts

```bash
# Root
pnpm install          # Install all dependencies
pnpm build            # Build all packages
pnpm dev              # Run all dev servers
pnpm lint             # Lint all packages
pnpm typecheck        # Type check all packages

# Database
pnpm db:generate      # Generate Prisma client
pnpm db:push          # Push schema to database
pnpm db:migrate       # Run migrations

# Per-package
cd apps/web && pnpm dev
cd apps/telegram-bot && pnpm dev
cd packages/core && pnpm build
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make changes
4. Run tests and linting
5. Submit a PR

## 📄 License

MIT
