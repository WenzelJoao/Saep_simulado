CREATE DATABASE locadora_db;

\connect locadora_db;

CREATE TYPE "TipoVeiculo" AS ENUM ('PASSEIO', 'UTILITARIO', 'MOTO');
CREATE TYPE "TipoMovimentacao" AS ENUM ('ENTRADA', 'SAIDA');

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  senha TEXT NOT NULL,
  "criadoEm" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE veiculos (
  id SERIAL PRIMARY KEY,
  modelo TEXT NOT NULL,
  marca TEXT NOT NULL,
  cor TEXT NOT NULL,
  tipo "TipoVeiculo" NOT NULL,
  capacidade INTEGER NOT NULL,
  "valorLocacao" DOUBLE PRECISION NOT NULL,
  "quantidadeDisponivel" INTEGER NOT NULL DEFAULT 0,
  "estoqueMinimo" INTEGER NOT NULL DEFAULT 1,
  "criadoEm" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "atualizadoEm" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE clientes (
  id SERIAL PRIMARY KEY,
  nome TEXT NOT NULL,
  cpf TEXT NOT NULL UNIQUE,
  telefone TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  cnh TEXT NOT NULL UNIQUE,
  "criadoEm" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE locacoes (
  id SERIAL PRIMARY KEY,
  "clienteId" INTEGER NOT NULL REFERENCES clientes(id),
  "veiculoId" INTEGER NOT NULL REFERENCES veiculos(id),
  "dataRetirada" TIMESTAMP NOT NULL,
  "dataDevolucao" TIMESTAMP,
  "valorTotal" DOUBLE PRECISION NOT NULL,
  status TEXT NOT NULL DEFAULT 'ABERTA',
  "criadoEm" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE movimentacoes (
  id SERIAL PRIMARY KEY,
  "veiculoId" INTEGER NOT NULL REFERENCES veiculos(id),
  "usuarioId" INTEGER NOT NULL REFERENCES usuarios(id),
  tipo "TipoMovimentacao" NOT NULL,
  "dataMovimentacao" TIMESTAMP NOT NULL,
  "quantidadeAnterior" INTEGER NOT NULL,
  "quantidadeNova" INTEGER NOT NULL,
  "criadoEm" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO usuarios (nome, email, senha) VALUES
('Administrador', 'admin@locadora.com', '123456'),
('Maria Souza', 'maria@locadora.com', 'maria123'),
('Joao Pereira', 'joao@locadora.com', 'joao123');

INSERT INTO veiculos (modelo, marca, cor, tipo, capacidade, "valorLocacao", "quantidadeDisponivel", "estoqueMinimo") VALUES
('Onix', 'Chevrolet', 'Prata', 'PASSEIO', 5, 150.00, 8, 3),
('Gol', 'Volkswagen', 'Branco', 'PASSEIO', 5, 130.50, 5, 2),
('Hilux', 'Toyota', 'Preto', 'UTILITARIO', 5, 320.00, 3, 2),
('Strada', 'Fiat', 'Vermelho', 'UTILITARIO', 2, 210.00, 4, 2),
('Biz 125', 'Honda', 'Azul', 'MOTO', 2, 70.00, 10, 4),
('Factor 150', 'Yamaha', 'Cinza', 'MOTO', 2, 85.00, 2, 3);

INSERT INTO clientes (nome, cpf, telefone, email, cnh) VALUES
('Ana Oliveira', '11122233344', '(11) 98888-1111', 'ana@email.com', '12345678901'),
('Carlos Mendes', '22233344455', '(21) 97777-2222', 'carlos@email.com', '23456789012'),
('Fernanda Lima', '33344455566', '(31) 96666-3333', 'fernanda@email.com', '34567890123');

INSERT INTO locacoes ("clienteId", "veiculoId", "dataRetirada", "dataDevolucao", "valorTotal", status) VALUES
(1, 1, '2026-07-01', '2026-07-05', 600.00, 'FINALIZADA'),
(2, 3, '2026-07-03', NULL, 960.00, 'ABERTA'),
(3, 5, '2026-07-06', '2026-07-08', 140.00, 'FINALIZADA');

INSERT INTO movimentacoes ("veiculoId", "usuarioId", tipo, "dataMovimentacao", "quantidadeAnterior", "quantidadeNova") VALUES
(1, 1, 'SAIDA', '2026-07-01', 9, 8),
(3, 2, 'SAIDA', '2026-07-03', 4, 3),
(5, 3, 'ENTRADA', '2026-07-08', 9, 10);
