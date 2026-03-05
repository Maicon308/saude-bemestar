# Script para iniciar o Frontend React no macOS/Linux

#!/bin/bash

echo ""
echo "================================================"
echo "  Iniciando Frontend React..."
echo "================================================"
echo ""

cd frontend

# Instalar dependências se não existirem
if [ ! -d "node_modules" ]; then
    echo "Instalando dependências npm..."
    npm install
fi

# Executar o servidor
npm start
