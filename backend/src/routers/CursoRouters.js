import { Router } from "express";

const cursosRouter = Router();

// Os cursos serão cadastrados pelo Thunder Client usando POST /cursos.
const cursos = [];

const proximoId = () => cursos.length
  ? Math.max(...cursos.map((curso) => curso.id)) + 1
  : 1;

// GET /cursos — listar todos os cursos.
cursosRouter.get("/", (req, res) => {
  res.json(cursos);
});

// GET /cursos/:id — buscar um curso pelo ID.
cursosRouter.get("/:id", (req, res) => {
  const curso = cursos.find((item) => item.id === Number(req.params.id));
  if (!curso) return res.status(404).json({ mensagem: "Curso não encontrado" });
  res.json(curso);
});

// POST /cursos — cadastrar um curso.
cursosRouter.post("/", (req, res) => {
  const { nome, duracao } = req.body;
  if (!nome || !duracao) {
    return res.status(400).json({ mensagem: "Informe nome e duração" });
  }

  const curso = { id: proximoId(), nome, duracao };
  cursos.push(curso);
  res.status(201).json(curso);
});

export default cursosRouter;
