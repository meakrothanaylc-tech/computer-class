@echo off
title WE MADE FOR MORE
cd /d "%~dp0"
echo ==========================================
echo     WE MADE FOR MORE - Starting App...    
echo ==========================================
start /b python -m http.server 8000
timeout /t 1 /nobreak >nul
start "" "http://localhost:8000"
