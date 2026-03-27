import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../components/login/Login";
import Menu from "../components/menu/Menu";
import Pesquisadores from "../pages/Pesquisadores/Pesquisadores";
import GrupoPesquisa from "../pages/GrupoPesquisa/GrupoPesquisa";
import DetalhePesquisador from "../pages/DetalhePesquisador/DetalhePesquisador";




export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/pesquisadores" replace />} />
      
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/pesquisadores" element={<Pesquisadores />} />

      <Route path="/GrupoPesquisa" element={<GrupoPesquisa />} />

      <Route path="/pesquisador/:id" element={<DetalhePesquisador />}/>


    </Routes>
  );
}
