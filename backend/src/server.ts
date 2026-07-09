import "dotenv/config";
import express from "express";
import cors from "cors";
import { veiculoRouter } from "./routes/veiculo.routes";
import { authRouter } from "./routes/auth.routes";
import { movimentacaoRouter } from "./routes/movimentacao.routes";
import { erroHandler, rotaNaoEncontrada } from "./middlewares/erroHandler";

const app = express();
const porta = Number(process.env.PORT ?? 3333);

const origensPermitidas = [
  "http://localhost:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5173",
  "http://127.0.0.1:5174",
];

app.use(cors({ origin: origensPermitidas }));
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/veiculos", veiculoRouter);
app.use("/auth", authRouter);
app.use("/movimentacoes", movimentacaoRouter);

app.use(rotaNaoEncontrada);
app.use(erroHandler);

app.listen(porta, () => {
  console.log(`API rodando em http://localhost:${porta}`);
});
