# Diagrama Entidade Relacionamento - Locadora de Veiculos

```mermaid
erDiagram
  USUARIO ||--o{ MOVIMENTACAO : registra
  VEICULO ||--o{ MOVIMENTACAO : recebe
  CLIENTE ||--o{ LOCACAO : realiza
  VEICULO ||--o{ LOCACAO : participa

  USUARIO {
    int id PK
    string nome
    string email UK
    string senha
    datetime criadoEm
  }

  VEICULO {
    int id PK
    string modelo
    string marca
    string cor
    enum tipo
    int capacidade
    float valorLocacao
    int quantidadeDisponivel
    int estoqueMinimo
    datetime criadoEm
    datetime atualizadoEm
  }

  CLIENTE {
    int id PK
    string nome
    string cpf UK
    string telefone
    string email UK
    string cnh UK
    datetime criadoEm
  }

  LOCACAO {
    int id PK
    int clienteId FK
    int veiculoId FK
    datetime dataRetirada
    datetime dataDevolucao
    float valorTotal
    string status
    datetime criadoEm
  }

  MOVIMENTACAO {
    int id PK
    int veiculoId FK
    int usuarioId FK
    enum tipo
    datetime dataMovimentacao
    int quantidadeAnterior
    int quantidadeNova
    datetime criadoEm
  }
```
