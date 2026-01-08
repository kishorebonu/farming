@echo off
chcp 65001 >nul
echo ========================================
echo  Sustainable Farming Marketplace
echo  Starting Server...
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Then run this script again.
    echo.
    pause
    exit /b 1
)

REM Check if npm is accessible
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: npm not found in PATH
    echo Trying to use npm.cmd instead...
    set NPM_CMD=npm.cmd
) else (
    set NPM_CMD=npm
)

echo Node.js found!
node --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    echo This may take a few minutes...
    echo.
    call %NPM_CMD% install
    if %ERRORLEVEL% NEQ 0 (
        echo ERROR: Failed to install dependencies!
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
) else (
    echo Dependencies already installed.
    echo.
)

echo Starting server...
echo.
echo Server will be available at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

call %NPM_CMD% start

pause
