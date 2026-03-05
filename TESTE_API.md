# 🧪 Teste Rápido da API

Este arquivo contém exemplos de requisições importação para testar a API do projeto.

## 📋 Usar com cURL, Postman ou REST Client

### 1. Listar todos os hábitos

```bash
curl -X GET http://localhost:8000/api/habitos/
```

**Resposta esperada:**
```json
{
  "count": 0,
  "next": null,
  "previous": null,
  "results": []
}
```

---

### 2. Criar um novo hábito

```bash
curl -X POST http://localhost:8000/api/habitos/ \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Beber água",
    "descricao": "Beber pelo menos 2 litros de água por dia para manter-se hidratado"
  }'
```

**Resposta esperada:**
```json
{
  "id": 1,
  "titulo": "Beber água",
  "descricao": "Beber pelo menos 2 litros de água por dia para manter-se hidratado",
  "criado_em": "2024-03-04T10:30:00Z"
}
```

---

### 3. Obter um hábito específico

```bash
curl -X GET http://localhost:8000/api/habitos/1/
```

**Resposta esperada:**
```json
{
  "id": 1,
  "titulo": "Beber água",
  "descricao": "Beber pelo menos 2 litros de água por dia para manter-se hidratado",
  "criado_em": "2024-03-04T10:30:00Z"
}
```

---

### 4. Atualizar um hábito

```bash
curl -X PUT http://localhost:8000/api/habitos/1/ \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Beber 2 litros de água",
    "descricao": "Aumentado para 2 litros por dia"
  }'
```

---

### 5. Deletar um hábito

```bash
curl -X DELETE http://localhost:8000/api/habitos/1/
```

---

### 6. Obter resumo de hábitos

```bash
curl -X GET http://localhost:8000/api/habitos/resumo/
```

**Resposta esperada:**
```json
{
  "total_habitos": 0
}
```

---

## 🔧 Teste com Postman

1. Abra o Postman
2. Crie uma nova collection
3. Adicione as requisições acima com os dados

---

## 🧬 Teste com VS Code REST Client

Se estiver usando VS Code, instale a extensão `REST Client` e crie um arquivo `test.http`:

```http
### Listar todos os hábitos
GET http://localhost:8000/api/habitos/

### Criar novo hábito
POST http://localhost:8000/api/habitos/
Content-Type: application/json

{
  "titulo": "Fazer exercício",
  "descricao": "30 minutos de exercício cardio por dia"
}

### Obter hábito específico
GET http://localhost:8000/api/habitos/1/

### Deletar hábito
DELETE http://localhost:8000/api/habitos/1/

### Resumo de hábitos
GET http://localhost:8000/api/habitos/resumo/
```

Depois, clique em "Send Request" em cada requisição.

---

## ✅ Checklist de Teste

- [ ] Listar hábitos retorna lista vazia
- [ ] Criar hábito retorna objeto com ID
- [ ] Obter hábito retorna dados corretos
- [ ] Atualizar hábito salva mudanças
- [ ] Deletar hábito remove do banco
- [ ] Frontend conecta ao backend
- [ ] Lista de hábitos carrega no React

---

**Se tudo passou, seu projeto está funcionando! 🎉**
