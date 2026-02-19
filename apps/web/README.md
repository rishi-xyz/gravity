# Gravity 🚀

A ChatGPT-like AI chat application built on Starknet with multi-modal input, NFT creation, and dual wallet system.

![Gravity Screenshot](./screenshot.png)

## Features

- **AI Chat Interface**: ChatGPT-style UI with streaming responses
- **Multi-Modal Input**: Text and voice input support
- **Dual Wallet System**: 
  - Custodial wallets (backend-managed)
  - User wallets (ArgentX, Braavos integration)
- **NFT Minting**: Create and mint NFTs directly from chat
- **Starknet Integration**: Full blockchain interaction via MCP tools
- **Transaction Management**: Send tokens, check balances, view history

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **UI**: shadcn/ui + Tailwind CSS
- **Database**: Neon PostgreSQL + Prisma ORM
- **Blockchain**: Starknet (starknet.js)
- **AI**: OpenAI GPT-4
- **Auth**: NextAuth.js

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL database (Neon recommended)
- OpenAI API key
- Starknet RPC endpoint (Infura/Alchemy)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/gravity.git
cd gravity
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your credentials
```

4. Run database migrations:
```bash
npx prisma migrate dev
```

5. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Environment Variables

```env
# Database
DATABASE_URL="postgresql://user:password@neon-host/dbname"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# OpenAI
OPENAI_API_KEY="sk-your-api-key"

# Starknet
STARKNET_RPC_URL="https://starknet-sepolia.infura.io/v3/YOUR_KEY"
STARKNET_NETWORK="sepolia"
NFT_CONTRACT_ADDRESS="0x..."

# Encryption
ENCRYPTION_KEY="your-32-char-encryption-key"

# Pinata (IPFS)
PINATA_API_KEY="your-pinata-key"
PINATA_SECRET_KEY="your-pinata-secret"
```

## Architecture

### Database Schema

The application uses Prisma with the following main entities:

- **User**: Authentication and profile
- **CustodialWallet**: Backend-managed Starknet wallets
- **UserWallet**: External wallet connections
- **Conversation**: Chat history
- **Message**: Individual messages with action tracking
- **NFT**: NFT metadata and minting status
- **Transaction**: All blockchain transactions

### Wallet System

**Custodial Wallet:**
- Created automatically on user registration
- Private keys encrypted with user's password
- AI can initiate transactions, user confirms
- Perfect for beginners

**User Wallet:**
- Connect existing ArgentX or Braavos wallet
- User signs all transactions
- Full control over private keys

### MCP (Model Context Protocol)

The AI uses MCP tools to interact with the blockchain:

- `get_balance`: Check wallet balance
- `create_transaction`: Prepare token transfers
- `mint_nft`: Create NFT minting transactions
- `get_transaction_history`: View past transactions

### NFT Minting Flow

1. User: "Mint an NFT of a cosmic dragon"
2. AI generates image (DALL-E)
3. Image uploaded to IPFS
4. MCP tool prepares mint transaction
5. User sees preview and confirms
6. Transaction submitted to Starknet
7. NFT record updated with token ID

## API Routes

### Authentication
- `POST /api/auth/register` - Create new account
- `POST /api/auth/[...nextauth]` - Sign in/out

### Chat
- `POST /api/chat` - Send message, get AI response
- `GET /api/chat/history` - Get conversation history

### Wallet
- `POST /api/wallet/custodial/create` - Create custodial wallet
- `GET /api/wallet/balance` - Get wallet balance
- `POST /api/wallet/connect` - Connect user wallet

### NFT
- `POST /api/nft/generate` - Generate NFT image
- `POST /api/nft/mint` - Mint NFT
- `GET /api/nft/gallery` - Get user's NFTs

### Transactions
- `POST /api/transactions/create` - Create transaction
- `POST /api/transactions/execute` - Execute transaction
- `GET /api/transactions/history` - Get transaction history

## Development

### Project Structure

```
gravity/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth pages
│   ├── api/               # API routes
│   ├── chat/              # Chat interface
│   ├── login/             # Login page
│   ├── register/          # Register page
│   └── page.tsx           # Landing page
├── components/
│   ├── ui/                # shadcn components
│   ├── chat/              # Chat components
│   ├── wallet/            # Wallet components
│   └── providers.tsx      # Context providers
├── lib/
│   ├── prisma.ts          # Database client
│   ├── auth.ts            # NextAuth config
│   ├── starknet/          # Blockchain utilities
│   └── mcp/               # MCP server & tools
├── prisma/
│   └── schema.prisma      # Database schema
└── types/                 # TypeScript types
```

### Adding MCP Tools

To add a new MCP tool:

1. Create tool in `lib/mcp/tools/`:
```typescript
const myTool: MCPTool = {
  name: "my_tool",
  description: "What this tool does",
  parameters: {
    type: "object",
    properties: {
      param1: { type: "string" }
    },
    required: ["param1"]
  },
  handler: async (params, context) => {
    // Implementation
    return result
  }
}
```

2. Register in `lib/mcp/tools/index.ts`:
```typescript
mcpServer.registerTool(myTool)
```

3. Update AI system prompt in `app/api/chat/route.ts`

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables
4. Deploy!

### Database Setup (Neon)

1. Create database on [Neon](https://neon.tech)
2. Get connection string
3. Add to `DATABASE_URL`
4. Run migrations: `npx prisma migrate deploy`

## Security Considerations

- Custodial wallet private keys are encrypted with AES-256-GCM
- All transactions require user confirmation
- Rate limiting on API routes
- Input validation with Zod
- CSRF protection via NextAuth

## Roadmap

- [ ] Real-time chat streaming
- [ ] Multi-chain support (Ethereum, Polygon)
- [ ] Token swap functionality
- [ ] Advanced NFT features (collections, royalties)
- [ ] Mobile app (React Native)
- [ ] Plugin system for custom tools

## Contributing

Contributions welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) first.

## License

MIT License - see [LICENSE](./LICENSE) for details.

## Support

- Discord: [Join our community](https://discord.gg/gravity)
- Twitter: [@gravity_ai](https://twitter.com/gravity_ai)
- Email: support@gravity.ai

---

Built with ❤️ on Starknet
