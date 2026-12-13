@echo off
cd /d "c:\Users\bidif\OneDrive\Desktop\the-people-manual"
start /B npm run dev > dev.log 2>&1
timeout /t 10 >nul
taskkill /f /im node.exe >nul 2>&1
taskkill /f /im vite.exe >nul 2>&1
