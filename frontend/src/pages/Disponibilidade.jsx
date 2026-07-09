import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ordenarPorModelo(lista) {
  const ordenada = [...lista];

  for (let i = 1; i < ordenada.length; i += 1) {
    const atual = ordenada[i];
    let j = i - 1;

    while (
      j >= 0 &&
      ordenada[j].modelo.localeCompare(atual.modelo, "pt-BR", {
        sensitivity: "base",
      }) > 0
    ) {
      ordenada[j + 1] = ordenada[j];
      j -= 1;
    }

    ordenada[j + 1] = atual;
  }

  return ordenada;
}

export default function Disponibilidade() {
  const hoje = new Date().toISOString().slice(0, 10);
  const [veiculos, setVeiculos] = useState([]);
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [veiculoId, setVeiculoId] = useState("");
  const [tipo, setTipo] = useState("SAIDA");
  const [dataMovimentacao, setDataMovimentacao] = useState(hoje);
  const [mensagem, setMensagem] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const veiculosOrdenados = useMemo(() => ordenarPorModelo(veiculos), [veiculos]);
  const veiculoSelecionado = veiculos.find((veiculo) => veiculo.id === Number(veiculoId));

  async function carregarDados() {
    setCarregando(true);
    try {
      const [resVeiculos, resMovimentacoes] = await Promise.all([
        api.get("/veiculos"),
        api.get("/movimentacoes"),
      ]);
      setVeiculos(resVeiculos.data);
      setMovimentacoes(resMovimentacoes.data);
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  async function handleSubmit(evento) {
    evento.preventDefault();

    if (!veiculoId) {
      setMensagem({ tipo: "erro", texto: "Selecione um veiculo." });
      return;
    }

    if (!dataMovimentacao) {
      setMensagem({ tipo: "erro", texto: "Informe a data da movimentacao." });
      return;
    }

    try {
      const { data } = await api.post("/movimentacoes", {
        veiculoId: Number(veiculoId),
        tipo,
        dataMovimentacao,
      });

      const texto = data.alertaEstoque
        ? `Movimentacao registrada. Alerta: ${data.veiculo.marca} ${data.veiculo.modelo} ficou abaixo do estoque minimo.`
        : "Movimentacao registrada com sucesso.";

      setMensagem({ tipo: data.alertaEstoque ? "erro" : "sucesso", texto });
      await carregarDados();
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: erro.message });
    }
  }

  return (
    <main className="container">
      <header className="cabecalho cabecalho--linha">
        <div>
          <h1>Disponibilidade de Veiculos</h1>
          <p>Entrada e saida de estoque</p>
        </div>
        <Link className="botao" to="/principal">
          Voltar
        </Link>
      </header>

      {mensagem && (
        <div className={`alerta alerta--${mensagem.tipo}`}>
          {mensagem.texto}
          <button type="button" onClick={() => setMensagem(null)}>
            fechar
          </button>
        </div>
      )}

      <section className="cartao">
        <h2>Registrar movimentacao</h2>
        <form className="formulario" onSubmit={handleSubmit}>
          <label>
            Veiculo
            <select value={veiculoId} onChange={(evento) => setVeiculoId(evento.target.value)}>
              <option value="">Selecione</option>
              {veiculosOrdenados.map((veiculo) => (
                <option key={veiculo.id} value={veiculo.id}>
                  {veiculo.modelo} - {veiculo.marca}
                </option>
              ))}
            </select>
          </label>

          <label>
            Tipo
            <select value={tipo} onChange={(evento) => setTipo(evento.target.value)} disabled={!veiculoId}>
              <option value="SAIDA">Saida</option>
              <option value="ENTRADA">Entrada</option>
            </select>
          </label>

          <label>
            Data
            <input
              type="date"
              value={dataMovimentacao}
              onChange={(evento) => setDataMovimentacao(evento.target.value)}
            />
          </label>

          {veiculoSelecionado && (
            <div className="resumo-estoque">
              <strong>Disponivel: {veiculoSelecionado.quantidadeDisponivel}</strong>
              <span>Estoque minimo: {veiculoSelecionado.estoqueMinimo}</span>
            </div>
          )}

          <div className="acoes-formulario">
            <button type="submit" className="botao botao--primario">
              Registrar
            </button>
          </div>
        </form>
      </section>

      <section className="cartao">
        <h2>Veiculos em ordem alfabetica</h2>
        {carregando ? (
          <p>Carregando...</p>
        ) : (
          <div className="tabela-wrapper">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Modelo</th>
                  <th>Marca</th>
                  <th>Tipo</th>
                  <th>Disponivel</th>
                  <th>Minimo</th>
                </tr>
              </thead>
              <tbody>
                {veiculosOrdenados.map((veiculo) => (
                  <tr key={veiculo.id}>
                    <td>{veiculo.modelo}</td>
                    <td>{veiculo.marca}</td>
                    <td>{veiculo.tipo}</td>
                    <td>{veiculo.quantidadeDisponivel}</td>
                    <td>{veiculo.estoqueMinimo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="cartao">
        <h2>Historico de movimentacoes</h2>
        {movimentacoes.length === 0 ? (
          <p>Nenhuma movimentacao registrada.</p>
        ) : (
          <div className="tabela-wrapper">
            <table className="tabela">
              <thead>
                <tr>
                  <th>Data</th>
                  <th>Veiculo</th>
                  <th>Tipo</th>
                  <th>Anterior</th>
                  <th>Nova</th>
                  <th>Responsavel</th>
                </tr>
              </thead>
              <tbody>
                {movimentacoes.map((movimentacao) => (
                  <tr key={movimentacao.id}>
                    <td>{new Date(movimentacao.dataMovimentacao).toLocaleDateString("pt-BR")}</td>
                    <td>
                      {movimentacao.veiculo.marca} {movimentacao.veiculo.modelo}
                    </td>
                    <td>{movimentacao.tipo}</td>
                    <td>{movimentacao.quantidadeAnterior}</td>
                    <td>{movimentacao.quantidadeNova}</td>
                    <td>{movimentacao.usuario.nome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
