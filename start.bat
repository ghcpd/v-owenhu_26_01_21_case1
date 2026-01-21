@echo off
echo ============================================
echo    AgileNexus - Enterprise Scrum Management
echo ============================================
echo.
echo Installing pnpm dependencies...
call pnpm install
if errorlevel 1 (
    echo.
    echo Error: Failed to install dependencies.
    echo Make sure you have Node.js 18+ and pnpm installed.
    echo.
    echo To install pnpm: npm install -g pnpm
    pause
    exit /b 1
)
echo.
echo Dependencies installed successfully!
echo.
echo Starting AgileNexus Development Server...
echo.
echo Opening browser at http://localhost:5173
start "" "http://localhost:5173"
pnpm dev
