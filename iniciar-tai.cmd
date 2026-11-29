@echo off
setlocal
cd /d "%~dp0app"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao foi encontrado. Instale Node.js 20 ou superior.
  pause
  exit /b 1
)
node scripts\build-lite.mjs
if errorlevel 1 (
  echo Falha ao preparar o aplicativo.
  pause
  exit /b 1
)
node local-server.mjs --lan
pause
