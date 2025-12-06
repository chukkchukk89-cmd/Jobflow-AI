#!/bin/bash

# Kill any existing node/vite processes to ensure a clean slate
echo "Stopping existing servers..."
pkill -f "node server/index.js"
pkill -f "vite"

# Clear old logs
rm -f backend.log frontend.log

echo "Starting Backend Server (port 3001)..."
# Start backend and redirect stdout/stderr to backend.log
nohup node server/index.js > backend.log 2>&1 &
BACKEND_PID=$!

echo "Starting Frontend Server (port 3000)..."
# Start frontend and redirect stdout/stderr to frontend.log
nohup npm run dev > frontend.log 2>&1 &
FRONTEND_PID=$!

echo "Servers started!"
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "------------------------------------------------"
echo "Streaming logs (Press Ctrl+C to stop viewing logs, servers will keep running)"
echo "If you see 'Error', please copy and paste it."
echo "------------------------------------------------"

# Tail both logs
tail -f backend.log frontend.log