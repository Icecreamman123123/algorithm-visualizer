@echo off
echo Starting Algorithm Visualizer...
cd /d "%~dp0"
call npm install
call npm run dev
