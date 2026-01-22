@echo off
echo ========================================
echo  AgileNexus Development Server
echo ========================================
echo.
echo Installing pnpm dependencies...
call pnpm install
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to install dependencies.
    echo Please make sure pnpm is installed globally.
    echo Run: npm install -g pnpm
    pause
    exit /b 1
)

echo.
echo ========================================
echo Starting AgileNexus Development Server...
echo ========================================
echo.
echo The application will open in your browser at:
echo http://localhost:5173
echo.
echo Press Ctrl+C to stop the server
echo.

timeout /t 2 /nobreak > nul
start "" "http://localhost:5173"

pnpm dev
