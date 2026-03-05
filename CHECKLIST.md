# ✅ CHECKLIST DE INSTALAÇÃO

Use este checklist para verificar se tudo foi configurado corretamente.

---

## 🖥️ PRÉ-REQUISITOS

- [ ] **Python 3.8+** instalado
  ```powershell
  python --version
  ```

- [ ] **Node.js 14+** e **npm** instalados
  ```powershell
  node --version
  npm --version
  ```

- [ ] **Git** instalado (opcional)
  ```powershell
  git --version
  ```

---

## 📁 ESTRUTURA DE PASTAS

- [ ] Pasta `backend/` criada
- [ ] Pasta `frontend/` criada
- [ ] Arquivos README.md, INICIAR_PROJETO.md criados na raiz

---

## 🔧 BACKEND (Django)

### Pasta backend/

- [ ] `.venv/` criado (virtual environment)
- [ ] `.venv/Scripts/` contém activate.ps1 ou activate.bat
- [ ] `db.sqlite3` presente (banco de dados)
- [ ] `manage.py` presente

### Arquivos de Configuração

- [ ] `projeto_config/settings.py` - Configurações Django
- [ ] `projeto_config/urls.py` - URLs da API
- [ ] `projeto_config/wsgi.py` - WSGI server config
- [ ] `projeto_config/__init__.py` - Arquivo vazio

### App habitos

- [ ] `habitos/models.py` - Modelo Habito
- [ ] `habitos/views.py` - ViewSet API
- [ ] `habitos/serializers.py` - Serializador
- [ ] `habitos/urls.py` - URLs /habitos/
- [ ] `habitos/admin.py` - Admin config
- [ ] `habitos/apps.py` - App config
- [ ] `habitos/migrations/` - Pasta de migrations

### Dependências

- [ ] `requirements.txt` com:
  - Django==4.2.10
  - djangorestframework==3.14.0
  - django-cors-headers==4.3.1
  - python-decouple==3.8

- [ ] `.env` criado com:
  ```
  DEBUG=True
  SECRET_KEY=...
  DB_ENGINE=django.db.backends.sqlite3
  ```

- [ ] `.env.example` presente
- [ ] `.gitignore` presente

### Verificar Instalação

```powershell
cd backend
.\.venv\Scripts\activate.ps1
python -m pip list
```

Você deve ver:
- [ ] Django 4.2.10
- [ ] djangorestframework 3.14.0
- [ ] django-cors-headers 4.3.1
- [ ] python-decouple 3.8

---

## 🌐 FRONTEND (React)

### Pasta frontend/

- [ ] `src/` criada com arquivos React
- [ ] `public/` criada com index.html
- [ ] `package.json` presente

### Arquivos React

- [ ] `src/App.js` - Componente principal
- [ ] `src/App.css` - Estilos
- [ ] `src/index.js` - Entrada
- [ ] `src/index.css` - Estilos globais
- [ ] `src/components/ListaHabitos.js` - Componente lista
- [ ] `src/components/ListaHabitos.css` - Estilos lista
- [ ] `src/components/FormularioHabito.js` - Componente formulário
- [ ] `src/components/FormularioHabito.css` - Estilos formulário

### Arquivos de Config

- [ ] `public/index.html` - HTML principal
- [ ] `package.json` com dependências React
- [ ] `.gitignore` presente

### node_modules (será criado)

- [ ] `node_modules/` ainda não foi criado (será criado com `npm install`)

---

## 📄 ARQUIVOS NA RAIZ

- [ ] `README.md` - Documentação completa
- [ ] `INICIAR_PROJETO.md` - Guia rápido ⭐
- [ ] `TESTE_API.md` - Exemplos de requisições
- [ ] `ESTRUTURA.md` - Estrutura do projeto
- [ ] `CHECKLIST.md` - Este arquivo

### Scripts de Inicialização

- [ ] `iniciar_backend.bat` - Inicia backend (Windows)
- [ ] `iniciar_frontend.bat` - Inicia frontend (Windows)
- [ ] `iniciar_backend.sh` - Inicia backend (macOS/Linux)
- [ ] `iniciar_frontend.sh` - Inicia frontend (macOS/Linux)

---

## ⚙️ PRÓXIMOS PASSOS

### 1️⃣ Instalar dependências do Frontend

```powershell
cd frontend
npm install
```

- [ ] Comando executado com sucesso
- [ ] Pasta `node_modules/` criada
- [ ] `package-lock.json` criado

### 2️⃣ Testar Backend

```powershell
cd backend
.\.venv\Scripts\activate.ps1
python manage.py runserver
```

- [ ] Servidor inicia em http://localhost:8000
- [ ] API acessível em http://localhost:8000/api/habitos/

### 3️⃣ Testar Frontend

Em outro terminal:

```powershell
cd frontend
npm start
```

- [ ] Servidor React inicia em http://localhost:3000
- [ ] Página carrega sem erros
- [ ] Console do navegador sem erros graves

### 4️⃣ Validar Comunicação

- [ ] Frontend conecta ao backend
- [ ] API retorna lista vazia de hábitos: `{"count": 0, "results": []}`
- [ ] Formulário carrega e pode ser preenchido
- [ ] Hábito criado aparece na lista

---

## 🧪 TESTES DE FUNCIONAMENTO

### Backend

```powershell
# Listar hábitos
curl http://localhost:8000/api/habitos/
```

- [ ] Retorna JSON com estrutura correta

```powershell
# Criar hábito
curl -X POST http://localhost:8000/api/habitos/ `
  -H "Content-Type: application/json" `
  -d '{"titulo":"Teste","descricao":"Descrição teste"}'
```

- [ ] Retorna hábito criado com ID

### Frontend

- [ ] Página carrega sem erros CSS
- [ ] Botão "+ Adicionar Hábito" funciona
- [ ] Modal/formulário abre
- [ ] Campos podem ser preenchidos
- [ ] Hábito é adicionado à lista
- [ ] Estilo com gradiente roxo está presente

---

## 🐛 TROUBLESHOOTING

Se algo não funcionou:

### Erro: "No module named 'django'"
- [ ] .venv está ativado?
- [ ] `pip install -r requirements.txt` foi executado?

### Erro: "Port 3000 already in use"
- [ ] Feche outra aplicação usando a porta
- [ ] Ou execute: `set PORT=3001 & npm start`

### Erro: "Cannot find module 'react'"
- [ ] Execute `npm install` na pasta frontend
- [ ] Aguarde a instalação completar

### CORS error no console
- [ ] Backend está rodando?
- [ ] URL em App.js está correta? (localhost:8000)

---

## 📊 RESUMO

| Item | Status | Observações |
|------|--------|-------------|
| Python instalado | [ ] | 3.8+ |
| Node.js instalado | [ ] | 14+ |
| .venv criado | [ ] | backend/.venv/ |
| Dependências instaladas | [ ] | pip install completo |
| Backend testado | [ ] | port 8000 |
| Frontend testado | [ ] | port 3000 |
| Comunicação validada | [ ] | API funciona |

---

## 🎉 TUDO PRONTO!

Se todos os itens estão marcados ✅, você está pronto para:

1. 📖 Ler `INICIAR_PROJETO.md` para instruções
2. 👨‍💻 Começar a desenvolver!
3. 🚀 Adicionar novas funcionalidades

---

## 📞 HELP

Se encontrar problemas:

1. Consulte `README.md` para documentação completa
2. Leia `TESTE_API.md` para exemplos de requisições
3. Verifiquetodas as pastas estão criadas (use `dir` no Windows)
4. Tente desativar e reativar o .venv

---

**Documentação e projeto 100% pronto! 🚀**

Comece lendo: `INICIAR_PROJETO.md`
