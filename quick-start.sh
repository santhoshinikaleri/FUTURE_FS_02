#!/bin/bash

echo "========================================"
echo "   Mini CRM - Quick Start Script"
echo "========================================"
echo ""

echo "[1/4] Installing server dependencies..."
cd server
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install server dependencies"
    exit 1
fi
echo "✓ Server dependencies installed"
echo ""

echo "[2/4] Installing client dependencies..."
cd ../client
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install client dependencies"
    exit 1
fi
echo "✓ Client dependencies installed"
echo ""

echo "[3/4] Installing root dependencies..."
cd ..
npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install root dependencies"
    exit 1
fi
echo "✓ Root dependencies installed"
echo ""

echo "========================================"
echo "   Installation Complete! ✓"
echo "========================================"
echo ""
echo "Next Steps:"
echo "1. Make sure MongoDB is running (run 'mongod' in another terminal)"
echo "2. Edit server/.env file with your MongoDB URI"
echo "3. Run 'npm run dev' to start the application"
echo ""
echo "Optional: Run 'cd server && node seed.js' to add sample data"
echo ""
echo "For detailed setup instructions, see SETUP_GUIDE.md"
echo ""
