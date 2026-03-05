# ⚡ INICIAR PROJETO - Instruções Rápidas

## 🎯 Resumo Geral

O projeto foi totalmente configurado! Aqui estão os passos finais para colocar tudo funcionando.

---

## 📱 O QUE JÁ FOI FEITO ✅

✓ Virtual Environment (.venv) criado no backend  
✓ Dependências do Django instaladas  
✓ Banco de dados inicializado (SQLite)  
✓ Estrutura de pastas completa e organizada  
✓ Frontend React estruturado  
✓ API REST pronta para uso  

---

## 🚀 PRÓXIMOS PASSOS

### 1️⃣ OPÇÃO A: Usar SQLite (Recomendado para começar)

**✅ Já está pronto!** O projeto está configurado para usar SQLite por padrão.

Basta seguir os passos 2 e 3 abaixo.

---

### 1️⃣ OPÇÃO B: Usar PostgreSQL (Produção)

Se preferir usar PostgreSQL:

1. **Instale PostgreSQL** em seu sistema
2. **Crie uma database:**
   ```sql
   psql -U postgres
   CREATE DATABASE saude_bem_estar;
   \q
   ```

3. **Instale o driver PostgreSQL:**
   ```powershell
   cd backend
   .\.venv\Scripts\activate.ps1
   pip install psycopg2-binary==2.9.9
   ```
   
   Se isso falhar no Windows, instale o [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)

4. **Crie o arquivo `.env` no backend:**
   ```env
   DEBUG=True
   SECRET_KEY=sua-chave-secreta-aqui
   
   DB_ENGINE=django.db.backends.postgresql
   DB_NAME=saude_bem_estar
   DB_USER=postgres
   DB_PASSWORD=sua-senha-postgres
   DB_HOST=localhost
   DB_PORT=5432
   ```

5. **Execute as migrações:**
   ```powershell
   python manage.py migrate
   ```

---

## 2️⃣ INICIAR O BACKEND (Django)

### Terminal 1: Backend

```powershell
cd backend
.\.venv\Scripts\activate.ps1
python manage.py runserver
```

**Saída esperada:**
```
Starting development server at http://127.0.0.1:8000/
```

**URLs importantes:**
- 🔗 API: http://localhost:8000/api/habitos/
- 🔐 Admin: http://localhost:8000/admin/ (criar superusuário abaixo)

---

## 3️⃣ INICIAR O FRONTEND (React)

### Terminal 2: Frontend (novo terminal)

```powershell
cd frontend
npm install
npm start
```

**Saída esperada:**
```
Compiled successfully!
Local:            http://localhost:3000
```

---

## 4️⃣ CRIAR SUPERUSUÁRIO (Admin Django)

Em uma **nova sessão do terminal**, com o .venv ativado:

```powershell
cd backend
.\.venv\Scripts\activate.ps1
python manage.py createsuperuser
```

Siga as instruções:
- Username: `admin` (ou seu nome)
- Email: `seu@email.com`
- Password: `sua-senha-segura`
- Confirm password: `repita-a-senha`

Depois acesse: http://localhost:8000/admin/

---

## ✨ TUDO PRONTO!

Agora você tem:

- ✅ **Backend Django** rodando em http://localhost:8000
- ✅ **Frontend React** rodando em http://localhost:3000
- ✅ **API REST** funcional e documentada
- ✅ **Admin Panel** do Django em http://localhost:8000/admin/

---

## 📝 ADICIONAR HÁBITOS

### Via Interface React:

1. Abra http://localhost:3000
2. Clique em "+ Adicionar Hábito"
3. Preencha:
   - **Título:** Ex: "Beber 2L de água"
   - **Descrição:** "Aumenta hidratação e regulação do corpo..."
4. Clique em "Salvar Hábito"

### Via Admin Django (httpocalhost:8000/admin/):

1. Faça login com seu superusuário
2. Vá para "Hábitos"
3. Clique "+ Adicionar Hábito"
4. Preencha os campos e salve

### Via cURL (API REST):

```bash
curl -X POST http://localhost:8000/api/habitos/ \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Meditação",
    "descricao": "10 minutos de meditação diários"
  }'
```

---

## 🐛 TROUBLESHOOTING

### Erro: "Port 3000 is already in use"
```powershell
# Use outra porta
$env:PORT=3001
npm start
```

### Erro: "ModuleNotFoundError: No module named django"
```powershell
# Verifique se o .venv está ativado
.\.venv\Scripts\activate.ps1
pip install -r requirements.txt
```

### Erro: "Cannot GET /"
Certifique-se de que:
1. Backend está rodando em http://localhost:8000
2. Frontend está rodando em http://localhost:3000
3. Arquivo `.env` está correto (se usando PostgreSQL)

### Frontend não conecta ao Backend
1. Verifique se o Django está rodando: http://localhost:8000/api/habitos/
2. Verifique se há erro de CORS no console do navegador
3. Reinicie ambos os servidores

---

## 📚 ARQUIVOS IMPORTANTES

```
├── backend/
│   ├── .venv/                    # Virtual Environment
│   ├── projeto_config/
│   │   ├── settings.py           # Configurações (banco, apps, CORS)
│   │   └── urls.py               # URLs da API
│   ├── habitos/
│   │   ├── models.py             # Modelo Habito
│   │   ├── views.py              # API ViewSet
│   │   ├── serializers.py        # Serializers REST
│   │   └── urls.py               # URLs da app
│   ├── manage.py                 # Command-line tool
│   └── requirements.txt           # Dependências Python
│
└── frontend/
    ├── src/
    │   ├── App.js                # Componente principal
    │   ├── components/
    │   │   ├── ListaHabitos.js
    │   │   └── FormularioHabito.js
    │   └── App.css               # Estilos
    └── package.json              # Dependências Node
```

---

## 🎓 PRÓXIMOS PASSOS DE DESENVOLVIMENTO

1. **Autenticação:**
   - Implementar login com tokens JWT
   - Proteger endpoints da API

2. **Funcionalidades:**
   - Adicionar categorias de hábitos
   - Implementar sistema de progresso/pontos
   - Notificações de lembretes

3. **Interface:**
   - Gráficos de progresso
   - Dashboard com estatísticas
   - Tema claro/escuro

4. **Banco de Dados:**
   - Migrar para PostgreSQL em produção
   - Implementar backups automáticos

---

## 📖 LINKS ÚTEIS

- 📘 [Django Official Docs](https://docs.djangoproject.com/)
- ⚛️ [React Official Docs](https://react.dev/)
- 🔌 [DRF Documentation](https://www.django-rest-framework.org/)
- 🐘 [PostgreSQL Training](https://www.postgresql.org/docs/)

---

**Boa sorte no desenvolvimento! 🚀**

Qualquer dúvida, consulte o `README.md` para documentação completa.
