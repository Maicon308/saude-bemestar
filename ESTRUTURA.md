# 📁 ESTRUTURA COMPLETA DO PROJETO

```
Sistema de Saúde e Bem-Estar/
│
├── 📄 README.md                     ← Documentação completa do projeto
├── 📄 INICIAR_PROJETO.md            ← Instruções rápidas para começar ⭐
├── 📄 TESTE_API.md                  ← Exemplos de requisições da API
├── 📄 ESTRUTURA.md                  ← Este arquivo
│
├── 🎯 iniciar_backend.bat           ← Script para iniciar backend (Windows)
├── 🎯 iniciar_frontend.bat          ← Script para iniciar frontend (Windows)
├── 🎯 iniciar_backend.sh            ← Script para iniciar backend (macOS/Linux)
├── 🎯 iniciar_frontend.sh           ← Script para iniciar frontend (macOS/Linux)
│
│
├─── 🔧 BACKEND (Django + Python) ───────────────────────────────────
│
├── backend/
│   │
│   ├── .venv/                       ← Virtual Environment Python ⭐
│   │   ├── Scripts/                 (Windows)
│   │   ├── bin/                     (macOS/Linux)
│   │   └── lib/                     (Dependências Python)
│   │
│   ├── projeto_config/              ← Configuração principal do Django
│   │   ├── __init__.py
│   │   ├── settings.py              ⭐ Configurações: banco, apps, CORS
│   │   ├── urls.py                  ⭐ Rotas principais da API
│   │   ├── wsgi.py                  (Servidor WSGI)
│   │   └── asgi.py                  (Servidor ASGI)
│   │
│   ├── habitos/                     ← App de gerenciamento de hábitos
│   │   ├── migrations/              (Histórico de banco de dados)
│   │   │   └── __init__.py
│   │   ├── __init__.py
│   │   ├── admin.py                 ⭐ Configuração Django Admin
│   │   ├── apps.py                  (Configuração da app)
│   │   ├── models.py                ⭐ Modelo Habito (banco de dados)
│   │   ├── serializers.py           ⭐ Serializador REST
│   │   ├── urls.py                  ⭐ Rotas /api/habitos/
│   │   └── views.py                 ⭐ ViewSet API REST
│   │
│   ├── db.sqlite3                   ← Banco de dados SQLite (criado automaticamente)
│   ├── manage.py                    ⭐ Command-line utility Django
│   ├── requirements.txt              ⭐ Dependências Python
│   ├── .env                         ⭐ Variáveis de ambiente (criado)
│   ├── .env.example                 (Exemplo de .env)
│   └── .gitignore                   (Arquivos ignorados pelo git)
│
│
├─── 🌐 FRONTEND (React + Node.js) ─────────────────────────────────
│
├── frontend/
│   │
│   ├── node_modules/                ← Dependências Node.js (será criado com npm install)
│   │
│   ├── public/
│   │   ├── index.html               ⭐ HTML principal
│   │   └── favicon.ico              (Ícone da aba)
│   │
│   ├── src/
│   │   ├── components/              ← Componentes React
│   │   │   ├── ListaHabitos.js      ⭐ Componente que lista hábitos
│   │   │   ├── ListaHabitos.css     (Estilos da lista)
│   │   │   ├── FormularioHabito.js  ⭐ Componente de formulário
│   │   │   └── FormularioHabito.css (Estilos do formulário)
│   │   │
│   │   ├── App.js                   ⭐ Componente principal
│   │   ├── App.css                  ⭐ Estilos globais
│   │   ├── index.js                 ⭐ Ponto de entrada React
│   │   └── index.css                (Estilos da página)
│   │
│   ├── package.json                 ⭐ Dependências Node.js
│   ├── .gitignore                   (Arquivos ignorados pelo git)
│   └── .env (opcional)              (Variáveis de ambiente React)
│
```

---

## 📊 RESUMO DO QUE FOI CRIADO

### Backend (Django)

| Arquivo | Descrição |
|---------|-----------|
| **settings.py** | Configurações: banco SQLite, apps, CORS, REST Framework |
| **urls.py** | Rotas da API em `/api/` |
| **models.py** | Modelo `Habito` com campos titulo, descricao, criado_em |
| **serializers.py** | Converte dados do modelo para JSON |
| **views.py** | ViewSet CRUD completo para hábitos |
| **urls.py** (habitos) | Rotas /api/habitos/ |
| **admin.py** | Interface de administração |

### Frontend (React)

| Arquivo | Descrição |
|---------|-----------|
| **App.js** | Componente principal que gerencia estado |
| **ListaHabitos.js** | Componente que exibe lista de hábitos |
| **FormularioHabito.js** | Componente de formulário para adicionar hábitos |
| **App.css** | Estilos com gradiente e cards |
| **index.js** | Ponto de entrada da aplicação |

### Scripts de Inicialização

| Script | Descrição |
|--------|-----------|
| **iniciar_backend.bat** | Inicia Django no Windows |
| **iniciar_frontend.bat** | Inicia React no Windows |
| **iniciar_backend.sh** | Inicia Django em macOS/Linux |
| **iniciar_frontend.sh** | Inicia React em macOS/Linux |

---

## 🚀 FLUXO DE FUNCIONAMENTO

```
1. Usuário acessa http://localhost:3000
    ↓
2. React App (App.js) carrega
    ↓
3. Faz requisição GET para http://localhost:8000/api/habitos/
    ↓
4. Django retorna lista de hábitos em JSON
    ↓
5. React renderiza os hábitos em cards
    ↓
6. Usuário pode:
   - Visualizar hábitos
   - Adicionar novo hábito (POST)
   - Deletar hábito (DELETE)
    ↓
7. Tudo sincronizado em tempo real
```

---

## 🔌 ENDPOINTS DA API

```
GET    /api/habitos/              → Lista todos os hábitos
POST   /api/habitos/              → Cria novo hábito
GET    /api/habitos/{id}/         → Obtém hábito específico
PUT    /api/habitos/{id}/         → Atualiza hábito
DELETE /api/habitos/{id}/         → Deleta hábito
GET    /api/habitos/resumo/       → Resumo (total de hábitos)
```

---

## 📦 DEPENDÊNCIAS INSTALADAS

### Backend (Python)
- ✅ Django 4.2.10
- ✅ djangorestframework 3.14.0
- ✅ django-cors-headers 4.3.1
- ✅ python-decouple 3.8
- (Opcional) psycopg2-binary 2.9.9 (PostgreSQL)

### Frontend (Node.js)
- ⏳ React 18.2.0
- ⏳ axios 1.6.5 (será instalado com `npm install`)
- ⏳ react-scripts 5.0.1

---

## ⭐ ARQUIVOS MAIS IMPORTANTES

1. **README.md** - Documentação completa
2. **INICIAR_PROJETO.md** - Guia rápido para começar
3. **backend/projeto_config/settings.py** - Configurações Django
4. **backend/habitos/models.py** - Modelo de dados
5. **backend/habitos/views.py** - API endpoints
6. **frontend/src/App.js** - Componente principal React
7. **iniciar_backend.bat** - Inicia servidor Django
8. **iniciar_frontend.bat** - Inicia servidor React

---

## 🔄 PRÓXIMOS PASSOS

1. ✅ **Verificar estrutura** - Você está aqui!
2. 📖 Ler o `INICIAR_PROJETO.md`
3. 🏃 Executar os scripts `iniciar_backend.bat` e `iniciar_frontend.bat`
4. 🧪 Testar usando `TESTE_API.md`
5. 💪 Começar a desenvolver!

---

## 💾 BANCO DE DADOS

Atualmente: **SQLite** (db.sqlite3)

Para usar **PostgreSQL**:
1. Editar `.env` no backend
2. Executar `pip install psycopg2-binary`
3. Rodar migrations novamente

---

**🎉 Projeto pronto para desenvolvimento!**

Para começar, leia `INICIAR_PROJETO.md`
