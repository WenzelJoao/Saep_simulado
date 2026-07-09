import { PrismaClient, TipoMovimentacao, TipoVeiculo } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.movimentacao.deleteMany();
  await prisma.locacao.deleteMany();
  await prisma.cliente.deleteMany();
  await prisma.veiculo.deleteMany();
  await prisma.usuario.deleteMany();

  await prisma.usuario.createMany({
    data: [
      { nome: "Administrador", email: "admin@locadora.com", senha: "123456" },
      { nome: "Maria Souza", email: "maria@locadora.com", senha: "maria123" },
      { nome: "Joao Pereira", email: "joao@locadora.com", senha: "joao123" },
    ],
  });

  const veiculos = await prisma.veiculo.createManyAndReturn({
    data: [
      {
        modelo: "Onix",
        marca: "Chevrolet",
        cor: "Prata",
        tipo: TipoVeiculo.PASSEIO,
        capacidade: 5,
        valorLocacao: 150,
        quantidadeDisponivel: 8,
        estoqueMinimo: 3,
      },
      {
        modelo: "Gol",
        marca: "Volkswagen",
        cor: "Branco",
        tipo: TipoVeiculo.PASSEIO,
        capacidade: 5,
        valorLocacao: 130.5,
        quantidadeDisponivel: 5,
        estoqueMinimo: 2,
      },
      {
        modelo: "Hilux",
        marca: "Toyota",
        cor: "Preto",
        tipo: TipoVeiculo.UTILITARIO,
        capacidade: 5,
        valorLocacao: 320,
        quantidadeDisponivel: 3,
        estoqueMinimo: 2,
      },
      {
        modelo: "Strada",
        marca: "Fiat",
        cor: "Vermelho",
        tipo: TipoVeiculo.UTILITARIO,
        capacidade: 2,
        valorLocacao: 210,
        quantidadeDisponivel: 4,
        estoqueMinimo: 2,
      },
      {
        modelo: "Biz 125",
        marca: "Honda",
        cor: "Azul",
        tipo: TipoVeiculo.MOTO,
        capacidade: 2,
        valorLocacao: 70,
        quantidadeDisponivel: 10,
        estoqueMinimo: 4,
      },
      {
        modelo: "Factor 150",
        marca: "Yamaha",
        cor: "Cinza",
        tipo: TipoVeiculo.MOTO,
        capacidade: 2,
        valorLocacao: 85,
        quantidadeDisponivel: 2,
        estoqueMinimo: 3,
      },
    ],
  });

  const clientes = await prisma.cliente.createManyAndReturn({
    data: [
      {
        nome: "Ana Oliveira",
        cpf: "11122233344",
        telefone: "(11) 98888-1111",
        email: "ana@email.com",
        cnh: "12345678901",
      },
      {
        nome: "Carlos Mendes",
        cpf: "22233344455",
        telefone: "(21) 97777-2222",
        email: "carlos@email.com",
        cnh: "23456789012",
      },
      {
        nome: "Fernanda Lima",
        cpf: "33344455566",
        telefone: "(31) 96666-3333",
        email: "fernanda@email.com",
        cnh: "34567890123",
      },
    ],
  });

  const usuarios = await prisma.usuario.findMany({ orderBy: { id: "asc" } });

  await prisma.locacao.createMany({
    data: [
      {
        clienteId: clientes[0].id,
        veiculoId: veiculos[0].id,
        dataRetirada: new Date("2026-07-01T00:00:00"),
        dataDevolucao: new Date("2026-07-05T00:00:00"),
        valorTotal: 600,
        status: "FINALIZADA",
      },
      {
        clienteId: clientes[1].id,
        veiculoId: veiculos[2].id,
        dataRetirada: new Date("2026-07-03T00:00:00"),
        dataDevolucao: null,
        valorTotal: 960,
        status: "ABERTA",
      },
      {
        clienteId: clientes[2].id,
        veiculoId: veiculos[4].id,
        dataRetirada: new Date("2026-07-06T00:00:00"),
        dataDevolucao: new Date("2026-07-08T00:00:00"),
        valorTotal: 140,
        status: "FINALIZADA",
      },
    ],
  });

  await prisma.movimentacao.createMany({
    data: [
      {
        veiculoId: veiculos[0].id,
        usuarioId: usuarios[0].id,
        tipo: TipoMovimentacao.SAIDA,
        dataMovimentacao: new Date("2026-07-01T00:00:00"),
        quantidadeAnterior: 9,
        quantidadeNova: 8,
      },
      {
        veiculoId: veiculos[2].id,
        usuarioId: usuarios[1].id,
        tipo: TipoMovimentacao.SAIDA,
        dataMovimentacao: new Date("2026-07-03T00:00:00"),
        quantidadeAnterior: 4,
        quantidadeNova: 3,
      },
      {
        veiculoId: veiculos[4].id,
        usuarioId: usuarios[2].id,
        tipo: TipoMovimentacao.ENTRADA,
        dataMovimentacao: new Date("2026-07-08T00:00:00"),
        quantidadeAnterior: 9,
        quantidadeNova: 10,
      },
    ],
  });

  console.log("Seed concluido com usuarios, veiculos, clientes, locacoes e movimentacoes.");
}

main()
  .catch((erro) => {
    console.error(erro);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
