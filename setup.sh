#!/bin/bash

echo "🚀 Setting up Login Application..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check if Docker is available for PostgreSQL
if command -v docker &> /dev/null; then
    echo "🐳 Docker found. Setting up PostgreSQL with Docker..."
    docker-compose up -d postgres
    echo "✅ PostgreSQL is running on port 5432"
else
    echo "⚠️  Docker not found. Please ensure PostgreSQL is installed and running."
fi

# Install root dependencies
echo "📦 Installing root dependencies..."
npm install

# Install backend dependencies
echo "📦 Installing backend dependencies..."
cd backend
npm install

# Install frontend dependencies
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

# Go back to root
cd ..

echo "✅ Setup complete!"
echo ""
echo "🔧 Next steps:"
echo "1. Ensure PostgreSQL is running"
echo "2. Update backend/.env with your database credentials"
echo "3. Run 'npm run dev:backend' in one terminal"
echo "4. Run 'npm run dev:frontend' in another terminal"
echo ""
echo "🌐 The application will be available at:"
echo "   Frontend: http://localhost:3000"
echo "   Backend:  http://localhost:3001"