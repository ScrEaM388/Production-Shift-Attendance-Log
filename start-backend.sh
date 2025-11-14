#!/bin/bash

echo "🚀 Starting Production Shift Attendance System"
echo "=============================================="
echo ""

# Check if MySQL is running
if ! pgrep -x "mysqld" > /dev/null; then
    echo "❌ MySQL is not running. Please start MySQL first."
    exit 1
fi

echo "✅ MySQL is running"
echo ""

# Start Backend Server
echo "📦 Starting Backend Server..."
echo "   Location: server/"
echo "   URL: http://localhost:5001"
echo ""

cd server
node server.js
