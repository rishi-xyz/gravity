#!/bin/bash

# Gravity Monorepo Setup Script

echo "🚀 Setting up Gravity Monorepo..."

# Check for pnpm
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed. Please install it first:"
    echo "   npm install -g pnpm"
    exit 1
fi

# Check for Node.js 20+
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 20 ]; then
    echo "❌ Node.js 20+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ pnpm version: $(pnpm -v)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
pnpm install

# Setup environment files
echo ""
echo "📝 Setting up environment files..."

if [ ! -f "apps/web/.env" ]; then
    cp apps/web/.env.example apps/web/.env
    echo "✅ Created apps/web/.env (please edit with your values)"
else
    echo "✅ apps/web/.env already exists"
fi

if [ ! -f "apps/telegram-bot/.env" ]; then
    cp apps/telegram-bot/.env.example apps/telegram-bot/.env
    echo "✅ Created apps/telegram-bot/.env (please edit with your values)"
else
    echo "✅ apps/telegram-bot/.env already exists"
fi

# Generate Prisma client
echo ""
echo "🗄️  Generating Prisma client..."
cd packages/database && pnpm db:generate && cd ../..

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit environment files in apps/web/.env and apps/telegram-bot/.env"
echo "2. Run 'pnpm db:push' to sync database schema"
echo "3. Run 'pnpm dev' to start all apps"
echo ""
echo "To run individual apps:"
echo "  - Web: pnpm dev --filter @gravity/web"
echo "  - Telegram Bot: pnpm dev --filter @gravity/telegram-bot"
