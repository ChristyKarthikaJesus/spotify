@echo off
title Symphony Player Launcher
cls
echo =======================================================
echo          WELCOME TO SYMPHONY MUSIC PLAYER              
echo =======================================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js was not found on your system.
    echo Please install Node.js from https://nodejs.org/ to run Symphony.
    echo.
    pause
    exit /b
)

:: Check for node_modules and install if missing
if not exist "node_modules\" (
    echo [INFO] Installing package dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies. Check your connection.
        pause
        exit /b
    )
    echo [INFO] Dependencies installed successfully.
    echo.
)

:: Launch the browser to localhost:3000 in 2 seconds in the background
echo [INFO] Starting Symphony client at http://localhost:3000 ...
timeout /t 2 /nobreak >nul
start http://localhost:3000

:: Start express server
call npm start
pause
