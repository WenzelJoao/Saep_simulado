import { Navigate, Route, Routes } from "react-router-dom";
import CadastroVeiculo from "./pages/CadastroVeiculo";
import Disponibilidade from "./pages/Disponibilidade";
import Login from "./pages/Login";
import Principal from "./pages/Principal";

function Protegida({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/principal"
        element={
          <Protegida>
            <Principal />
          </Protegida>
        }
      />
      <Route
        path="/veiculos"
        element={
          <Protegida>
            <CadastroVeiculo />
          </Protegida>
        }
      />
      <Route
        path="/disponibilidade"
        element={
          <Protegida>
            <Disponibilidade />
          </Protegida>
        }
      />

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
