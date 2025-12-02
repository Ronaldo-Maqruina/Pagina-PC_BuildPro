@echo off
REM Inicia Backend en terminal 1
start cmd /k "cd backend && node src/index.js"

REM Espera un poco y luego inicia Frontend en terminal 2
timeout /t 2 /nobreak
start cmd /k "cd frontend && node_modules\.bin\vite"

echo.
echo ===================================
echo Servidores iniciados:
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
echo ===================================
