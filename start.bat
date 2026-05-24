@echo off
set "NODE=d:\Aaron\pack-prototype\.tools\node-v22.16.0-win-x64"
set "PATH=%NODE%;%PATH%"
cd /d "d:\Aaron\pack-prototype"
if not exist "%NODE%\node.exe" (
  echo Portable Node not found. Install Node from https://nodejs.org or run setup once.
  pause
  exit /b 1
)
if not exist "node_modules" (
  echo Installing dependencies...
  call npm install
)
echo Starting dev server at http://localhost:5173/
start http://localhost:5173/
call npm run dev
