#!/bin/bash

# Presenter Prep AI - Development Setup Script
echo "🚀 Setting up Presenter Prep AI for local development..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker Desktop from https://www.docker.com/products/docker-desktop/"
    exit 1
fi

echo "✅ Prerequisites check passed"

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd frontend
npm install
cd ..

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install
cd ..

# Copy environment file
if [ ! -f .env ]; then
    echo "📝 Creating environment file..."
    cp .env.example .env
    echo "✅ Created .env file. You may need to edit it for your specific setup."
else
    echo "✅ .env file already exists"
fi

# Start database services
echo "🐳 Starting database services..."
docker-compose -f docker-compose.dev.yml up -d

# Wait for services to be ready
echo "⏳ Waiting for database services to be ready..."
sleep 15

# Set up database (this will fail until Prisma is set up, but that's expected)
echo "🗄️ Setting up database..."
cd backend
echo "Note: Database setup will be completed once Prisma schema is ready"
cd ..

echo ""
echo "🎉 Setup complete! Next steps:"
echo ""
echo "1. Review the .env file and adjust settings if needed"
echo "2. Start the development servers: npm run dev"
echo "3. Open http://localhost:3000 in your browser"
echo "4. Check the setup guide: docs/setup-guide.md"
echo ""
echo "To start development:"
echo "  npm run dev"
echo ""
echo "To stop database services:"
echo "  npm run docker:down"