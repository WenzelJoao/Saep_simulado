import { Router } from "express";
import { TipoMovimentacao } from "@prisma/client";
import { obterUsuarioPorToken } from "../auth";
import { ErroHttp } from "../middlewares/erroHandler";
import { prisma } from "../prisma";

export const movimentacaoRouter = Router();

function lerData(valor: unknown) {
  if (typeof valor !== "string" || !valor.trim()) {
    throw new ErroHttp(400, "Informe a data da movimentacao.");
  }

  const data = new Date(`${valor}T00:00:00`);
  if (Number.isNaN(data.getTime())) {
    throw new ErroHttp(400, "A data da movimentacao e invalida.");
  }

  return data;
}

movimentacaoRouter.get("/", async (req, res, next) => {
  try {
    await obterUsuarioPorToken(req.headers.authorization);

    const movimentacoes = await prisma.movimentacao.findMany({
      include: {
        veiculo: { select: { modelo: true, marca: true } },
        usuario: { select: { nome: true } },
      },
      orderBy: { criadoEm: "desc" },
      take: 20,
    });

    res.json(movimentacoes);
  } catch (erro) {
    next(erro);
  }
});

movimentacaoRouter.post("/", async (req, res, next) => {
  try {
    const usuario = await obterUsuarioPorToken(req.headers.authorization);
    const veiculoId = Number(req.body.veiculoId);
    const tipo = req.body.tipo;
    const dataMovimentacao = lerData(req.body.dataMovimentacao);

    if (!Number.isInteger(veiculoId) || veiculoId < 1) {
      throw new ErroHttp(400, "Selecione um veiculo valido.");
    }

    if (!Object.values(TipoMovimentacao).includes(tipo)) {
      throw new ErroHttp(400, "Tipo de movimentacao invalido.");
    }

    const resultado = await prisma.$transaction(async (tx) => {
      const veiculo = await tx.veiculo.findUnique({ where: { id: veiculoId } });
      if (!veiculo) {
        throw new ErroHttp(404, "Veiculo nao encontrado.");
      }

      if (tipo === TipoMovimentacao.SAIDA && veiculo.quantidadeDisponivel <= 0) {
        throw new ErroHttp(400, "Nao ha veiculos disponiveis para saida.");
      }

      const quantidadeAnterior = veiculo.quantidadeDisponivel;
      const quantidadeNova =
        tipo === TipoMovimentacao.ENTRADA
          ? quantidadeAnterior + 1
          : quantidadeAnterior - 1;

      const veiculoAtualizado = await tx.veiculo.update({
        where: { id: veiculo.id },
        data: { quantidadeDisponivel: quantidadeNova },
      });

      const movimentacao = await tx.movimentacao.create({
        data: {
          veiculoId: veiculo.id,
          usuarioId: usuario.id,
          tipo,
          dataMovimentacao,
          quantidadeAnterior,
          quantidadeNova,
        },
        include: {
          veiculo: { select: { modelo: true, marca: true } },
          usuario: { select: { nome: true } },
        },
      });

      return {
        movimentacao,
        veiculo: veiculoAtualizado,
        alertaEstoque:
          tipo === TipoMovimentacao.SAIDA &&
          quantidadeNova < veiculoAtualizado.estoqueMinimo,
      };
    });

    res.status(201).json(resultado);
  } catch (erro) {
    next(erro);
  }
});
