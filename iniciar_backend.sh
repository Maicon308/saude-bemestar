# Script para iniciar o Backend Django no macOS/Linux

#!/bin/bash

echo ""
echo "================================================"
echo "  Iniciando Backend Django..."
echo "================================================"
echo ""

cd backend

# Ativar virtual environment
source .venv/bin/activate

# Executar o servidor
python manage.py runserver
