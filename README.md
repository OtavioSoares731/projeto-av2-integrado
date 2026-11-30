# Sistema Acadêmico Simplificado — AV2 Integrada

Entrega do projeto integrado de Backend Framework + Frontend Framework. O backend mantém arrays de objetos em memória e expõe uma API REST em Express. O frontend usa React + Next.js App Router para buscar e renderizar os dados em cards.

## Estrutura

```text
sistemaacademico/
├── backend/
│   ├── src/
│   │   ├── index.js
│   │   └── routers/
│   │       ├── AlunosRouters.js
│   │       ├── ProfessoresRouters.js
│   │       └── CursoRouters.js
│   └── package.json
└── frontend/
    ├── app/
    │   ├── page.jsx
    │   ├── alunos/page.jsx
    │   ├── cursos/page.jsx
    │   └── professores/page.jsx
    └── components/
        ├── Cards.jsx
        ├── PageChrome.jsx
        └── ResourcePage.jsx
```

## Execução

Abra dois terminais.

### Backend

```bash
cd backend
npm install
npm run dev
```

O script inicia `src/index.js` e a API fica em `http://localhost:3001`.

### Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

A interface fica em `http://localhost:3000`.

## Organização do backend

O arquivo `backend/src/index.js` configura o Express, ativa CORS e JSON, e importa os routers separados:

- `backend/src/routers/AlunosRouters.js` com o CRUD completo de alunos;
- `backend/src/routers/CursoRouters.js` com `GET`, `GET/:id` e `POST` de cursos;
- `backend/src/routers/ProfessoresRouters.js` com `GET`, `GET/:id` e `POST` de professores.

Os routers são montados no `index.js` com `app.use("/alunos", alunosRouter)`, `app.use("/cursos", cursosRouter)` e `app.use("/professores", professoresRouter)`. Os três arrays começam vazios: os registros devem ser adicionados pelo Thunder Client usando as requisições `POST`.

## Rotas da API

- `GET /alunos`
- `GET /alunos/:id`
- `POST /alunos`
- `PUT /alunos/:id`
- `DELETE /alunos/:id`
- `GET /cursos`
- `GET /cursos/:id`
- `POST /cursos`
- `GET /professores`
- `GET /professores/:id`
- `POST /professores`

O backend usa `cors()`, `express.json()`, `req.body`, `req.params`, `find()`, `findIndex()`, `push()` e `splice()`, conforme o enunciado. Os dados são reiniciados quando o servidor é reiniciado.
