# 💪 Sistema de Saúde e Bem-Estar

Um projeto full-stack para gerenciar e acompanhar hábitos saudáveis. Combina um backend robusto com Django, um frontend interativo com React e um banco de dados PostgreSQL.

## 📋 Características

- ✅ API REST completa com Django REST Framework
- ✅ Interface interativa desenvolvida em React
- ✅ Banco de dados PostgreSQL
- ✅ Sistema de CRUD para hábitos
- ✅ Design responsivo com CSS3
- ✅ Documentação no Django Admin
- ✅ CORS configurado para comunicação frontend-backend

## 🏗️ Estrutura do Projeto

```
Sistema de Saúde e Bem-Estar/
├── backend/                      # Django Backend
│   ├── .venv/                   # Virtual Environment (será criado)
│   ├── projeto_config/          # Configuração do Django
│   │   ├── settings.py          # Configurações principais
│   │   ├── urls.py              # URLs do projeto
│   │   ├── wsgi.py              # WSGI config
│   │   └── asgi.py              # ASGI config
│   ├── habitos/                 # App de hábitos
│   │   ├── models.py            # Modelo Habito
│   │   ├── views.py             # ViewSet para API
│   │   ├── serializers.py       # Serializers REST
│   │   ├── urls.py              # URLs da app
│   │   ├── admin.py             # Configuração Admin
│   │   └── migrations/          # Migrações do banco
│   ├── manage.py                # Django command-line utility
│   ├── requirements.txt          # Dependências Python
│   └── .env.example             # Exemplo de variáveis de ambiente
│
├── frontend/                     # React Frontend
│   ├── public/
│   │   └── index.html           # HTML principal
│   ├── src/
│   │   ├── components/          # Componentes React
│   │   │   ├── ListaHabitos.js
│   │   │   ├── ListaHabitos.css
│   │   │   ├── FormularioHabito.js
│   │   │   └── FormularioHabito.css
│   │   ├── App.js               # Componente principal
│   │   ├── App.css              # Estilos da aplicação
│   │   ├── index.js             # Ponto de entrada
│   │   └── index.css            # Estilos globais
│   ├── package.json             # Dependências Node.js
│   └── .gitignore               # Arquivos ignorados git
│
└── README.md                     # Documentação (este arquivo)
```

## 🚀 Quick Start

### Pré-requisitos

- **Python 3.8+** instalado
- **Node.js 14+** e **npm** instalados
- **PostgreSQL 12+** instalado e em execução
- **Git** (opcional)

### 1️⃣ Configurar o Backend (Django)

#### Passo 1: Navegar para o diretório backend

```bash
cd backend
```

#### Passo 2: Criar Virtual Environment

**Windows (PowerShell):**
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**Windows (CMD):**
```cmd
python -m venv .venv
.venv\Scripts\activate.bat
```

**macOS/Linux:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

#### Passo 3: Instalar dependências

```bash
pip install -r requirements.txt
```

#### Passo 4: Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env  # macOS/Linux
copy .env.example .env  # Windows
```

Edite o `.env` com suas credenciais do PostgreSQL:

```env
DEBUG=True
SECRET_KEY=sua-chave-secreta-aqui

# PostgreSQL
DB_ENGINE=django.db.backends.postgresql
DB_NAME=saude_bem_estar
DB_USER=postgres
DB_PASSWORD=sua-senha-postgres
DB_HOST=localhost
DB_PORT=5432
```

#### Passo 5: Criar banco de dados PostgreSQL

```sql
-- Conectar ao PostgreSQL
psql -U postgres

-- Criar database
CREATE DATABASE saude_bem_estar;

-- Sair do psql
\q
```

#### Passo 6: Executar migrações

```bash
python manage.py migrate
```

#### Passo 7: Criar superusuário (Admin)

```bash
python manage.py createsuperuser
```

Siga as instruções para criar seu usuário administrador.

#### Passo 8: Iniciar servidor Django

```bash
python manage.py runserver
```

O backend estará disponível em: **http://localhost:8000**

**URLs importantes:**
- 🔗 API de Hábitos: http://localhost:8000/api/habitos/
- 🔐 Admin Panel: http://localhost:8000/admin/

### 2️⃣ Configurar o Frontend (React)

Abra um **novo terminal** e navegue para o frontend:

#### Passo 1: Navegar para o diretório frontend

```bash
cd frontend
```

#### Passo 2: Instalar dependências

```bash
npm install
```

#### Passo 3: Iniciar servidor React

```bash
npm start
```

O frontend estará disponível em: **http://localhost:3000**

## 📡 API Endpoints

### Listar todos os hábitos

```bash
GET /api/habitos/
```

**Resposta:**
```json
{
  "count": 2,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "titulo": "Beber água",
      "descricao": "Beber 2 litros de água por dia",
      "criado_em": "2024-03-01T10:30:00Z"
    }
  ]
}
```

### Criar novo hábito

```bash
POST /api/habitos/
Content-Type: application/json

{
  "titulo": "Fazer exercício",
  "descricao": "30 minutos de exercício diário"
}
```

### Obter um hábito específico

```bash
GET /api/habitos/{id}/
```

### Atualizar um hábito

```bash
PUT /api/habitos/{id}/
Content-Type: application/json

{
  "titulo": "Novo título",
  "descricao": "Nova descrição"
}
```

### Deletar um hábito

```bash
DELETE /api/habitos/{id}/
```

### Resumo de hábitos

```bash
GET /api/habitos/resumo/
```

## 🔐 Segurança

- CORS configurado apenas para `localhost:3000`
- Secret key deve ser alterada em produção
- Banco de dados PostgreSQL usa credenciais seguras
- Debug deve ser false em produção

## 🛠️ Tecnologias Utilizadas

### Backend
- **Django 4.2** - Framework web Python
- **Django REST Framework** - API REST
- **django-cors-headers** - CORS handling
- **psycopg2** - PostgreSQL adapter
- **python-decouple** - Gerenciamento de variáveis de ambiente

### Frontend  
- **React 18** - UI library
- **Axios** - HTTP client
- **CSS3** - Estilização

### Banco de Dados
- **PostgreSQL 12+** - Banco de dados relacional

## 📝 Modelo de Dados

### Habito

```python
class Habito(models.Model):
    titulo = CharField(max_length=200)           # Título do hábito
    descricao = TextField()                      # Descrição completa
    criado_em = DateTimeField(auto_now_add=True) # Data de criação
```

## 🌐 Variáveis de Ambiente

Crie um arquivo `.env` no diretório `backend/` com:

```env
# Django
DEBUG=True
SECRET_KEY=sua-chave-secreta-muito-segura

# Database PostgreSQL
DB_ENGINE=django.db.backends.postgresql
DB_NAME=saude_bem_estar
DB_USER=postgres
DB_PASSWORD=sua-senha
DB_HOST=localhost
DB_PORT=5432
```

## 📚 Desenvolvimento

### Executar testes

```bash
# Backend
cd backend
python manage.py test

# Frontend
cd frontend
npm test
```

### Build para produção

```bash
# Frontend
cd frontend
npm run build
```

## 🐛 Solução de Problemas

### Erro: "ModuleNotFoundError: No module named 'django'"

**Solução:** Verifique se o virtual environment está ativado e as dependências foram instaladas:

```bash
pip install -r requirements.txt
```

### Erro: "CORS block" no console do navegador

**Solução:** Verifique se o backend está em execução em http://localhost:8000

### Erro: "Connection refused" ao conectar ao PyPostgreSQL

**Solução:** Certifique-se de que:
1. PostgreSQL está em execução
2. Credenciais em `.env` estão corretas
3. Database foi criada

### Erro: "Port 3000 already in use"

**Solução:** Mude a porta do React:

```bash
SET PORT=3001 && npm start  # Windows
PORT=3001 npm start         # macOS/Linux
```

## 📖 Documentação Adicional

- [Django Documentation](https://docs.djangoproject.com/)
- [Django REST Framework](https://www.django-rest-framework.org/)
- [React Documentation](https://react.dev/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 👨‍💻 Contribuindo

Sinta-se à vontade para fazer fork, criar branches e submeter pull requests!

## 📄 Licença

Este projeto está sob a licença MIT. Veja LICENSE para mais detalhes.

## 🤝 Suporte

Encontrou um problema? Abra uma issue no repositório!

---

**Desenvolvido com ❤️ para saúde e bem-estar**

---

## 👨‍💻 Desenvolvedor

**Maicon Roberto Lima da Matta**  
RU: 4935523
