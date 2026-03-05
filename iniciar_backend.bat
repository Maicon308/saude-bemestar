@echo off
REM Script para iniciar o Backend Django no Windows

cd backend
echo.
echo ================================================
echo  Iniciando Backend Django...
echo ================================================
echo.

REM Ativar virtual environment
call .venv\Scripts\activate.bat

REM Executar o servidor
python manage.py runserver

pause
