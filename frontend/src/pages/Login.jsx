import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@locadora.com");
  const [senha, setSenha] = useState("123456");
  const [mensagem, setMensagem] = useState(null);
  const [carregando, setCarregando] = useState(false);

  async function handleSubmit(evento) {
    evento.preventDefault();
    setMensagem(null);

    if (!email.trim() || !senha) {
      setMensagem({ tipo: "erro", texto: "Informe email e senha." });
      return;
    }

    setCarregando(true);
    try {
      const { data } = await api.post("/auth/login", {
        email: email.trim(),
        senha,
      });
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", JSON.stringify(data.usuario));
      navigate("/principal");
    } catch (erro) {
      setMensagem({ tipo: "erro", texto: `${erro.message} Tente novamente.` });
      setSenha("");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="container container--estreito">
      <header className="cabecalho">
        <h1>Login</h1>
        <p>Locadora - SAEP</p>
      </header>

      {mensagem && <div className={`alerta alerta--${mensagem.tipo}`}>{mensagem.texto}</div>}

      <section className="cartao">
        <h2>Acesso ao sistema</h2>
        <form className="formulario formulario--uma-coluna" onSubmit={handleSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
            />
          </label>

          <label>
            Senha
            <input
              type="password"
              value={senha}
              onChange={(evento) => setSenha(evento.target.value)}
            />
          </label>

          <div className="acoes-formulario">
            <button type="submit" className="botao botao--primario" disabled={carregando}>
              {carregando ? "Entrando..." : "Entrar"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
