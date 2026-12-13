@echo off
cd /d "c:\Users\bidif\OneDrive\Desktop\the-people-manual"
start /B npm run dev > dev2.log 2>&1
timeout /t 12 >nul
taskkill /f /im node.exe >nul 2>&1
