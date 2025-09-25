#!/bin/bash

# Faithful Threads - Setup Script
# This script helps set up the development environment

echo "🌟 Setting up Faithful Threads - Islamic Streetwear E-commerce"
echo "============================================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ npm $(npm -v) detected"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"

# Create environment file if it doesn't exist
if [ ! -f .env.local ]; then
    echo ""
    echo "🔧 Creating environment configuration..."
    cp .env.example .env.local
    echo "✅ Created .env.local from .env.example"
    echo "   Please update .env.local with your actual API keys and configuration"
fi

# Check if git is initialized
if [ ! -d .git ]; then
    echo ""
    echo "📝 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: Faithful Threads e-commerce setup"
    echo "✅ Git repository initialized"
fi

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your API keys (Stripe, email, etc.)"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "📚 Documentation:"
echo "   - README.md for detailed setup instructions"
echo "   - Check src/data/products.ts to customize products"
echo "   - Modify tailwind.config.js for design customization"
echo ""
echo "🚀 Ready to launch your Islamic streetwear brand!"
echo "   Faith Over Fear • Modest & Mighty • Blessed & Grateful"
