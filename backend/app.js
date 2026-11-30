// API REST do Sistema Acadêmico Simplificado.
// A estrutura preserva a lógica do ServerNode iniciado em sala:
// arrays em memória, validação por middleware e métodos de array.

import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;

// Permite que o Next.js (porta 3000) faça requisições para esta API.
app.use(cors());
app.use(express.json());

// Dados iniciais de demonstração. Tudo permanece em memória.
const alunos = [
    { id: 1, nome: "Ana", curso: "Sistemas de Informação", semestre: 2, ativo: true },
    { id: 2, nome: "Carlos", curso: "Análise e Desenvolvimento de Sistemas", semestre: 3, ativo: true },
    { id: 3, nome: "Marina", curso: "Engenharia de Software", semestre: 4, ativo: false }
];

const cursos = [
    { id: 1, nome: "Sistemas de Informação", duracao: "4 anos" },
    { id: 2, nome: "Análise e Desenvolvimento de Sistemas", duracao: "2,5 anos" }
];

const professores = [
    { id: 1, nome: "Marcos", area: "Desenvolvimento Web" },
    { id: 2, nome: "Juliana", area: "Banco de Dados" }
];

let proximoIdAluno = 4;
let proximoIdCurso = 3;
let proximoIdProfessor = 3;

// Valida os campos necessários para cadastrar um aluno.
function validarAluno(req, res, next) {
    const { nome, curso, semestre, ativo } = req.body ?? {};

    if (typeof nome !== "string" || nome.trim() === "") {
        return res.status(400).json({ erro: "O campo 'nome' é obrigatório e deve ser um texto." });
    }
    if (typeof curso !== "string" || curso.trim() === "") {
        return res.status(400).json({ erro: "O campo 'curso' é obrigatório e deve ser um texto." });
    }
    if (!Number.isInteger(semestre) || semestre < 1) {
        return res.status(400).json({ erro: "O campo 'semestre' deve ser um número inteiro maior que zero." });
    }
    if (typeof ativo !== "boolean") {
        return res.status(400).json({ erro: "O campo 'ativo' deve ser true ou false." });
    }
    next();
}

// Valida o identificador recebido pela URL.
function validarId(req, res, next) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
        return res.status(400).json({ erro: "O ID deve ser um número inteiro positivo." });
    }
    req.idNumerico = id;
    next();
}

// Valida os dados de cadastro de curso.
function validarCurso(req, res, next) {
    const { nome, duracao } = req.body ?? {};
    if (typeof nome !== "string" || nome.trim() === "") {
        return res.status(400).json({ erro: "O campo 'nome' é obrigatório." });
    }
    if (typeof duracao !== "string" || duracao.trim() === "") {
        return res.status(400).json({ erro: "O campo 'duracao' é obrigatório." });
    }
    next();
}

// Valida os dados de cadastro de professor.
function validarProfessor(req, res, next) {
    const { nome, area } = req.body ?? {};
    if (typeof nome !== "string" || nome.trim() === "") {
        return res.status(400).json({ erro: "O campo 'nome' é obrigatório." });
    }
    if (typeof area !== "string" || area.trim() === "") {
        return res.status(400).json({ erro: "O campo 'area' é obrigatório." });
    }
    next();
}

// ==================== ALUNOS ====================

// Lista todos os alunos.
app.get("/alunos", (req, res) => {
    res.json(alunos);
});

// Busca um aluno pelo ID usando req.params e find().
app.get("/alunos/:id", validarId, (req, res) => {
    const aluno = alunos.find((item) => item.id === req.idNumerico);
    if (!aluno) return res.status(404).json({ mensagem: "Aluno não encontrado." });
    res.json(aluno);
});

// Cadastra um aluno usando req.body e push().
app.post("/alunos", validarAluno, (req, res) => {
    const aluno = {
        id: proximoIdAluno++,
        nome: req.body.nome.trim(),
        curso: req.body.curso.trim(),
        semestre: req.body.semestre,
        ativo: req.body.ativo
    };
    alunos.push(aluno);
    return res.status(201).json({ mensagem: "Aluno cadastrado com sucesso!", aluno });
});

// Atualiza somente os campos enviados no corpo da requisição.
app.put("/alunos/:id", validarId, (req, res) => {
    const aluno = alunos.find((item) => item.id === req.idNumerico);
    if (!aluno) return res.status(404).json({ mensagem: "Aluno não encontrado." });

    const dados = req.body ?? {};
    if (Object.keys(dados).length === 0) {
        return res.status(400).json({ erro: "Envie ao menos um campo para atualizar." });
    }
    if ("nome" in dados && (typeof dados.nome !== "string" || !dados.nome.trim())) {
        return res.status(400).json({ erro: "O campo 'nome' deve ser um texto não vazio." });
    }
    if ("curso" in dados && (typeof dados.curso !== "string" || !dados.curso.trim())) {
        return res.status(400).json({ erro: "O campo 'curso' deve ser um texto não vazio." });
    }
    if ("semestre" in dados && (!Number.isInteger(dados.semestre) || dados.semestre < 1)) {
        return res.status(400).json({ erro: "O campo 'semestre' deve ser um inteiro maior que zero." });
    }
    if ("ativo" in dados && typeof dados.ativo !== "boolean") {
        return res.status(400).json({ erro: "O campo 'ativo' deve ser true ou false." });
    }

    if ("nome" in dados) aluno.nome = dados.nome.trim();
    if ("curso" in dados) aluno.curso = dados.curso.trim();
    if ("semestre" in dados) aluno.semestre = dados.semestre;
    if ("ativo" in dados) aluno.ativo = dados.ativo;

    return res.json({ mensagem: "Aluno atualizado com sucesso!", aluno });
});

// Exclui um aluno usando findIndex() e splice().
app.delete("/alunos/:id", validarId, (req, res) => {
    const indice = alunos.findIndex((item) => item.id === req.idNumerico);
    if (indice === -1) return res.status(404).json({ mensagem: "Aluno não encontrado." });
    alunos.splice(indice, 1);
    return res.json({ mensagem: "Aluno excluído com sucesso." });
});

// ==================== CURSOS ====================

// As três rotas abaixo são as exigidas no enunciado.
app.get("/cursos", (req, res) => res.json(cursos));

app.get("/cursos/:id", validarId, (req, res) => {
    const curso = cursos.find((item) => item.id === req.idNumerico);
    if (!curso) return res.status(404).json({ mensagem: "Curso não encontrado." });
    res.json(curso);
});

app.post("/cursos", validarCurso, (req, res) => {
    const curso = {
        id: proximoIdCurso++,
        nome: req.body.nome.trim(),
        duracao: req.body.duracao.trim()
    };
    cursos.push(curso);
    return res.status(201).json({ mensagem: "Curso cadastrado com sucesso!", curso });
});

// ==================== PROFESSORES ====================

// As três rotas abaixo são as exigidas no enunciado.
app.get("/professores", (req, res) => res.json(professores));

app.get("/professores/:id", validarId, (req, res) => {
    const professor = professores.find((item) => item.id === req.idNumerico);
    if (!professor) return res.status(404).json({ mensagem: "Professor não encontrado." });
    res.json(professor);
});

app.post("/professores", validarProfessor, (req, res) => {
    const professor = {
        id: proximoIdProfessor++,
        nome: req.body.nome.trim(),
        area: req.body.area.trim()
    };
    professores.push(professor);
    return res.status(201).json({ mensagem: "Professor cadastrado com sucesso!", professor });
});

// Retorna mensagens claras para JSON malformado e erros inesperados.
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ erro: "JSON inválido. Verifique a sintaxe do corpo da requisição." });
    }
    console.error(err);
    return res.status(500).json({ erro: "Erro interno do servidor." });
});

// Inicia a API na porta 3001, conforme o material da AV2.
app.listen(PORT, () => {
    console.log(`API acadêmica ativa em http://localhost:${PORT}`);
});
