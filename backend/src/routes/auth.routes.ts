import { Router } from "express";
import { prisma } from "../prisma";
import { ErroHttp } from "../middlewares/erroHandler";
import { gerarToken, obterUsuarioPorToken } from "../auth";

export const authRouter = Router();

authRouter.post("/login", async (req, res, next) => {
  try {
    const email = typeof req.body.email === "string" ? req.body.email.trim() : "";
    const senha = typeof req.body.senha === "string" ? req.body.senha : "";

    if (!email || !senha) {
      throw new ErroHttp(400, "Informe email e senha.");
    }

    const usuario = await prisma.usuario.findUnique({ where: { email } });
    if (!usuario) {
      throw new ErroHttp(401, "Email nao cadastrado.");
    }

    if (usuario.senha !== senha) {
      throw new ErroHttp(401, "Senha incorreta.");
    }

    const dadosUsuario = {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
    };

    res.json({
      token: gerarToken(dadosUsuario),
      usuario: dadosUsuario,
    });
  } catch (erro) {
    next(erro);
  }
});

authRouter.get("/me", async (req, res, next) => {
  try {
    const usuario = await obterUsuarioPorToken(req.headers.authorization);
    res.json(usuario);
  } catch (erro) {
    next(erro);
  }
});
