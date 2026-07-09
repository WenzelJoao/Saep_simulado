import { prisma } from "./prisma";
import { ErroHttp } from "./middlewares/erroHandler";

export type UsuarioAutenticado = {
  id: number;
  nome: string;
  email: string;
};

export function gerarToken(usuario: UsuarioAutenticado) {
  return Buffer.from(`${usuario.id}:${usuario.email}`).toString("base64url");
}

export async function obterUsuarioPorToken(authorization?: string) {
  const [tipo, token] = authorization?.split(" ") ?? [];

  if (tipo !== "Bearer" || !token) {
    throw new ErroHttp(401, "Usuario nao autenticado.");
  }

  const conteudo = Buffer.from(token, "base64url").toString("utf8");
  const [idTexto, email] = conteudo.split(":");
  const id = Number(idTexto);

  if (!Number.isInteger(id) || !email) {
    throw new ErroHttp(401, "Token invalido.");
  }

  const usuario = await prisma.usuario.findUnique({
    where: { id },
    select: { id: true, nome: true, email: true },
  });

  if (!usuario || usuario.email !== email) {
    throw new ErroHttp(401, "Token invalido.");
  }

  return usuario;
}
