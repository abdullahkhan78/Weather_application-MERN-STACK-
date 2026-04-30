@echo off
title Weather App Launcher
echo ================================
echo   Starting Weather App...
echo ================================
echo.

:: Start Backend
echo [1/2] Starting Backend on port 3001...
start "Weather Backend" cmd /k "cd /d %~dp0backend && npm run dev"

:: Wait 3 seconds for backend to start
timeout /t 3 /nobreak > nul

:: Start Frontend
echo [2/2] Starting Frontend...
start "Weather Frontend" cmd /k "cd /d %~dp0frontend && npm start"

echo.
echo Both servers are starting!
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo You can close this window now.
pause
