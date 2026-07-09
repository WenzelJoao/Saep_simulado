import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function lerUsuarioLocal() {
  try {
    return JSON.parse(localStorage.getItem("usuario"));
  } catch {
    return null;
  }
}

export default function Principal() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(lerUsuarioLocal());

  useEffect(() => {
    async function carregarUsuario() {
      try {
        const { data } = await api.get("/auth/me");
        setUsuario(data);
        localStorage.setItem("usuario", JSON.stringify(data));
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        navigate("/login");
      }
    }

    carregarUsuario();
  }, [navigate]);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/login");
  }

  return (
    <main className="container">
      <header className="cabecalho cabecalho--linha">
        <div>
          <h1>Sistema da Locadora</h1>
          <p>Usuario logado: {usuario?.nome ?? "Carregando..."}</p>
        </div>
        <button type="button" className="botao" onClick={logout}>
          Sair
        </button>
      </header>

      <section className="grade-acesso">
        <Link className="atalho" to="/veiculos">
          <strong>Cadastro de Veiculos</strong>
          <span>Cadastrar, buscar, editar e excluir veiculos.</span>
        </Link>

        <Link className="atalho" to="/disponibilidade">
          <strong>Disponibilidade de Veiculos</strong>
          <span>Registrar entradas e saidas com alerta de estoque minimo.</span>
        </Link>
      </section>
    </main>
  );
}
