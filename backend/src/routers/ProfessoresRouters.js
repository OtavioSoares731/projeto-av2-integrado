import { Router } from "express";

const professoresRouter = Router();

// Os professores serão cadastrados pelo Thunder Client usando POST /professores.
const professores = [];

const proximoId = () => professores.length
  ? Math.max(...professores.map((professor) => professor.id)) + 1
  : 1;

// GET /professores — listar todos os professores.
professoresRouter.get("/", (req, res) => {
  res.json(professores);
});

// GET /professores/:id — buscar um professor pelo ID.
professoresRouter.get("/:id", (req, res) => {
  const professor = professores.find((item) => item.id === Number(req.params.id));
  if (!professor) return res.status(404).json({ mensagem: "Professor não encontrado" });
  res.json(professor);
});

// POST /professores — cadastrar um professor.
professoresRouter.post("/", (req, res) => {
  const { nome, area } = req.body;
  if (!nome || !area) {
    return res.status(400).json({ mensagem: "Informe nome e área" });
  }

  const professor = { id: proximoId(), nome, area };
  professores.push(professor);
  res.status(201).json(professor);
});

export default professoresRouter;
