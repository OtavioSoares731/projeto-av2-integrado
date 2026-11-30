# Projeto AV2 Integrado — Sistema Acadêmico Simplificado

Projeto derivado do `servernode_corrigido`, mantendo a lógica de arrays, validações,
`req.body`, `req.params`, `find`, `findIndex`, `push` e `splice`, e acrescentando
os recursos exigidos no enunciado: professores e frontend React + Next.js.

## Estrutura

```text
projeto-av2-integrado/
├── backend/
│   ├── package.json
│   └── app.js
└── frontend/
    ├── package.json
    ├── .env.local.example
    ├── app/
    │   ├── globals.css
    │   ├── layout.jsx
    │   ├── page.jsx
    │   ├── alunos/page.jsx
    │   ├── cursos/page.jsx
    │   └── professores/page.jsx
    └── components/
        ├── Cards.jsx
        ├── PageChrome.jsx
        └── ResourcePage.jsx
```

## Requisitos

- Node.js 18 ou superior e npm.
- Dois terminais para executar backend e frontend.
- Internet na primeira instalação das dependências.

## 1. Iniciar o backend

```bash
cd backend
npm install
npm run dev
```

API: `http://localhost:3001`

## 2. Iniciar o frontend

Em outro terminal:

```bash
cd frontend
npm install
```

Copie `.env.local.example` para `.env.local` (ou crie esse arquivo com
`NEXT_PUBLIC_API_URL=http://localhost:3001`) e execute:

```bash
npm run dev
```

Interface: `http://localhost:3000`

## Rotas exigidas

### Alunos — CRUD completo

- `GET /alunos`
- `GET /alunos/:id`
- `POST /alunos`
- `PUT /alunos/:id`
- `DELETE /alunos/:id`

Exemplo para POST /alunos:

```json
{
  "nome": "João Vitor",
  "curso": "Sistemas de Informação",
  "semestre": 2,
  "ativo": true
}
```

### Cursos

- `GET /cursos`
- `GET /cursos/:id`
- `POST /cursos`

Exemplo para POST /cursos:

```json
{
  "nome": "Sistemas de Informação",
  "duracao": "4 anos"
}
```

### Professores

- `GET /professores`
- `GET /professores/:id`
- `POST /professores`

Exemplo para POST /professores:

```json
{
  "nome": "Marcos",
  "area": "Desenvolvimento Web"
}
```

## Testes no Thunder Client

Use a base `http://localhost:3001`. Teste primeiro os GETs e depois POST, PUT e DELETE.
Para POST e PUT, selecione Body > JSON. Exemplos de corpos estão acima.

## Observações importantes

- Os arrays ficam na memória do processo. Os registros voltam aos dados iniciais quando
  o backend é reiniciado; não há banco de dados, conforme a proposta simplificada.
- O frontend não contém arrays próprios de alunos, cursos ou professores: ele busca
  os dados da API com `fetch`, guarda o resultado com `useState` e renderiza com `map`.
- O backend usa ES Modules (`import`/`export`) porque essa configuração aparece na
  etapa de backend do enunciado. A lógica de validação e manipulação dos arrays foi
  preservada e ampliada a partir do seu ServerNode corrigido.
- A atualização de aluno mantém a característica do código original: altera somente
  os campos enviados no corpo da requisição.
