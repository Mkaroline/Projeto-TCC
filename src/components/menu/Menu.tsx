import React from "react";
import { useLocation } from "react-router-dom";

import "./Menu.css";
import Header from "../Header/Header";

import AreaAtuacao from "../../pages/Filtros/AreaAtuacao";
import ProjetoPesquisa from "../../pages/Filtros/ProjetoPesquisa";
import ProducaoCientifica from "../../pages/Filtros/ProducaoCientifica";
import PesquisaCurriculo from "../../pages/Filtros/PesquisaCurriculoLattes";
import VinculacaoInstitucional from "../../pages/Filtros/VinculacaoInstitucional";
import BolsistasCNPq from "../../pages/Filtros/BolsistaCNPq";

import DiretorioGrupoPesquisa from "../../pages/Filtros/DiretorioGrupoPesquisa";
import IntegranteVinculacao from "../../pages/Filtros/IntegranteVinculacao";

const Menu: React.FC = () => {
  const { pathname } = useLocation();

  const isPesquisadores = pathname === "/pesquisadores";
  const isGrupos = pathname === "/grupos-pesquisa";

  return (
    <aside className="menu-container">
      <Header />

      <nav className="menu">
        {isPesquisadores && (
          <section className="menu-secao">
            <h3 className="titulo-menu">Filtros dos Pesquisadores</h3>

            <ul className="lista-filtros">
              <li><AreaAtuacao /></li>
              <li><ProjetoPesquisa /></li>
              <li><ProducaoCientifica /></li>
              <li><PesquisaCurriculo /></li>
              <li><VinculacaoInstitucional /></li>
              <li><BolsistasCNPq /></li>
            </ul>
          </section>
        )}

        {isGrupos && (
          <section className="menu-secao">
            <h3 className="titulo-menu">Filtros dos Grupos</h3>

            <ul className="lista-filtros">
              <li><DiretorioGrupoPesquisa /></li>
              <li><IntegranteVinculacao /></li>
            </ul>
          </section>
        )}
      </nav>
    </aside>
  );
};

export default Menu;
