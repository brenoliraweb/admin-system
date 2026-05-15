# 🔐 Backend - Admin System API

API RESTful desenvolvida com Node.js, Express, Sequelize e MySQL para autenticação e gerenciamento de usuários.

---

# 🚀 Tecnologias

- Node.js
- Express.js
- Sequelize
- MySQL
- JWT Authentication
- bcrypt
- Helmet
- CORS
- dotenv

---

# 📁 Estrutura do Projeto

```bash
src/
│
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── server.js
```

---

# ⚙️ Instalação

## Clone o projeto

```bash
git clone URL_DO_REPOSITORIO
```

---

## Entre na pasta backend

```bash
cd backend
```

---

## Instale as dependências

```bash
npm install
```

---

# 🔑 Configuração do Ambiente

Crie um arquivo `.env` baseado no `.env.example`

## `.env`

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha_mysql
DB_NAME=admin_system

JWT_SECRET=sua_chave_jwt

FRONTEND_URL=http://localhost:5173
```

---

# 🛢️ Banco de Dados

Crie o banco MySQL:

```sql
CREATE DATABASE admin_system;
```

---

# ▶️ Executando o Projeto

## Desenvolvimento

```bash
npm run dev
```

---

# 🔐 Autenticação

A API utiliza JWT Bearer Token.

Exemplo:

```http
Authorization: Bearer SEU_TOKEN
```

---

# 📌 Rotas da API

# 🔑 Auth Routes

## Criar usuário

```http
POST /auth/register
```

### Body

```json
{
  "name": "Breno",
  "email": "breno@gmail.com",
  "password": "123456"
}
```

---

## Login

```http
POST /auth/login
```

### Body

```json
{
  "email": "breno@gmail.com",
  "password": "123456"
}
```

---

# 👨‍💼 Admin Routes

## Listar usuários

```http
GET /admin/users
```

### Headers

```http
Authorization: Bearer TOKEN
```

---

## Deletar usuário

```http
DELETE /admin/users/:id
```

### Headers

```http
Authorization: Bearer TOKEN
```

---

# 🔒 Segurança

- Senhas criptografadas com bcrypt
- JWT Authentication
- Helmet Security
- Middleware de autenticação
- Middleware de autorização admin
- Variáveis de ambiente com dotenv
- CORS configurado

---

# 📦 Dependências Principais

```json
{
  "bcrypt": "^6.0.0",
  "cors": "^2.8.6",
  "dotenv": "^17.4.2",
  "express": "^5.2.1",
  "helmet": "^8.1.0",
  "jsonwebtoken": "^9.0.3",
  "mysql2": "^3.22.3",
  "sequelize": "^6.37.8"
}
```

---

# 📄 Scripts

## Rodar projeto em desenvolvimento

```bash
npm run dev
```

---

# 🧠 Funcionalidades

- Cadastro de usuários
- Login com JWT
- Controle de permissões admin
- CRUD de usuários
- Proteção de rotas
- Middleware global de erros
- Integração com MySQL

---

# 👨‍💻 Autor

Desenvolvido por Breno Lira Rocha.