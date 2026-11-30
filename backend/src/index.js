import express from "express";
import cors from "cors";
import alunosRouter from "./routers/AlunosRouters.js";
import professoresRouter from "./routers/ProfessoresRouters.js";
import cursosRouter from "./routers/CursoRouters.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensagem: "API do Sistema Acadêmico Simplificado", status: "online" });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Routers separados por recurso.
app.use("/alunos", alunosRouter);
app.use("/cursos", cursosRouter);
app.use("/professores", professoresRouter);

app.use((req, res) => {
  res.status(404).json({ mensagem: "Rota não encontrada" });
});

app.listen(PORT, () => {
  console.log(`API acadêmica executando em http://localhost:${PORT}`);
});
