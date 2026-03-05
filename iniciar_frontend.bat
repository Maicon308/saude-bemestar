@echo off
REM Script para iniciar o Frontend React no Windows

cd frontend
echo.
echo ================================================
echo  Iniciando Frontend React...
echo ================================================
echo.

REM Instalar dependências se não existirem
if not exist "node_modules" (
    echo Instalando dependências npm...
    call npm install
)

REM Executar o servidor
call npm start

pause
