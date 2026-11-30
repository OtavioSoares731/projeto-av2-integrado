import { Router } from "express";

const alunosRouter = Router();

// Os alunos serão cadastrados pelo Thunder Client usando POST /alunos.
const alunos = [];

const proximoId = () => alunos.length
  ? Math.max(...alunos.map((aluno) => aluno.id)) + 1
  : 1;

// GET /alunos — listar todos os alunos.
alunosRouter.get("/", (req, res) => {
  res.json(alunos);
});

// GET /alunos/:id — buscar um aluno pelo ID.
alunosRouter.get("/:id", (req, res) => {
  const aluno = alunos.find((item) => item.id === Number(req.params.id));
  if (!aluno) return res.status(404).json({ mensagem: "Aluno não encontrado" });
  res.json(aluno);
});

// POST /alunos — cadastrar um aluno.
alunosRouter.post("/", (req, res) => {
  const { nome, curso } = req.body;
  if (!nome || !curso) {
    return res.status(400).json({ mensagem: "Informe nome e curso" });
  }

  const aluno = { id: proximoId(), nome, curso };
  alunos.push(aluno);
  res.status(201).json(aluno);
});

// PUT /alunos/:id — atualizar um aluno.
alunosRouter.put("/:id", (req, res) => {
  const index = alunos.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ mensagem: "Aluno não encontrado" });

  const { nome, curso } = req.body;
  if (!nome || !curso) {
    return res.status(400).json({ mensagem: "Informe nome e curso" });
  }

  alunos[index] = { id: alunos[index].id, nome, curso };
  res.json(alunos[index]);
});

// DELETE /alunos/:id — excluir um aluno.
alunosRouter.delete("/:id", (req, res) => {
  const index = alunos.findIndex((item) => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ mensagem: "Aluno não encontrado" });

  const [aluno] = alunos.splice(index, 1);
  res.json({ mensagem: "Aluno excluído com sucesso", aluno });
});

export default alunosRouter;
