@echo off
echo ========================================
echo    Mini CRM - Quick Start Script
echo ========================================
echo.

echo [1/4] Installing server dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install server dependencies
    pause
    exit /b 1
)
echo ✓ Server dependencies installed
echo.

echo [2/4] Installing client dependencies...
cd ..\client
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install client dependencies
    pause
    exit /b 1
)
echo ✓ Client dependencies installed
echo.

echo [3/4] Installing root dependencies...
cd ..
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install root dependencies
    pause
    exit /b 1
)
echo ✓ Root dependencies installed
echo.

echo ========================================
echo    Installation Complete! ✓
echo ========================================
echo.
echo Next Steps:
echo 1. Make sure MongoDB is running (run 'mongod' in another terminal)
echo 2. Edit server/.env file with your MongoDB URI
echo 3. Run 'npm run dev' to start the application
echo.
echo Optional: Run 'cd server && node seed.js' to add sample data
echo.
echo For detailed setup instructions, see SETUP_GUIDE.md
echo.
pause
