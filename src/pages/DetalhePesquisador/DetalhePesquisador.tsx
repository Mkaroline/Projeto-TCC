import AreaAtuacao from "../Filtros/AreaAtuacao";
import BolsistaCNPq from "../Filtros/BolsistaCNPq";
import ProjetoPesquisa from "../Filtros/ProjetoPesquisa";
import ProducaoCientifica from "../Filtros/ProducaoCientifica";
import VinculacaoInstitucional from "../Filtros/VinculacaoInstitucional";
import PesquisaCurriculoLattes from "../Filtros/PesquisaCurriculoLattes";
import {  FaThumbtack } from "react-icons/fa";
import { FaLandmark } from "react-icons/fa";
import { FaGraduationCap} from "react-icons/fa";
import chartColumn from "../../assets/chart-column.svg";
import chartLine from "../../assets/chart-line.svg";
import book from "../../assets/book.svg";
import lattes from "../../assets/lattes.svg";
import la_orcid from"../../assets/la_orcid.svg";
import Vector from "../../assets/Vector.svg";

import { FaEllipsisV } from "react-icons/fa";
import brasão from '../../assets/brasão.png'; 
import { Bell } from "lucide-react";
import perfil1 from '../../assets/perfil1.jpg';
import { Link } from "react-router-dom";
import Ellipse15 from "../../assets/Ellipse15.svg";

export default function DetalhePesquisador() {
  return (
    <div style={{ display: "flex", gap: "60px", marginTop: "60px" }}>
      <div
        style={{
          width: "200px",
          display: "flex",  
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
        }}
      >
         <nav className="menu">
          <Link to="/pesquisadores">Pesquisadores</Link>
          
          <Link to="/GrupoPesquisa">Grupos de Pesquisa</Link>
        </nav>
        <div className="header-left">
          <div className="image-ufersa"></div>
          <img src={brasão} alt="brasao" className="imagem-ufersa" />
        </div>
        <div>
                   <AreaAtuacao />
                  <ProjetoPesquisa />
                  <ProducaoCientifica />
                  <PesquisaCurriculoLattes />
                  <VinculacaoInstitucional />
                  <BolsistaCNPq />
        </div>
        <div className="botoes-layout">
          <button className="limpar">Limpar</button>
          <button className="aplicar">Aplicar</button>
        </div>
      </div>
      <div style={{ flex: 1 }}>
   <div className="card-grupo-pesquisa">

  <div className="perfil-header">
    <img src={perfil1} alt="Perfil4" className="usuario" />

    <div className="perfil-nome">
      <h3>Ilaedna Delmiro Silva<FaEllipsisV className="icone-acoes" /></h3>
      <p>CV - Lattes atualizado em 28/07/2025</p>
    </div>
  </div>

 <div className="perfil-info">
  <p>
    <FaGraduationCap size={14} />
    <strong>Titulação máxima</strong><br />
    Mestrado em Física Aplicada - UFRN
  </p>

  <p>
    <FaLandmark size={14} />
    <strong>Departamento</strong><br />
    Pesquisador Convidado
  </p>

  <p>
    <FaThumbtack size={14} />
    <strong>Bolsista CNPq</strong><br />
    Não
  </p>
</div>
<div className="perfil-impacto">
  <h3>Indicadores de Impacto</h3>

  <div className="impacto-item">
    <strong className="impacto-titulo">Citações</strong>
    <div className="impacto-conteudo">
      <img src={chartColumn} alt="Citações" />
      <span>1147 <span className="impacto-periodo">Últimos 10 anos </span></span> 
    </div>
  </div>

  <div className="impacto-item">
    <strong className="impacto-titulo">Índice H</strong>
    <div className="impacto-conteudo">
      <img src={chartLine} alt="Índice H" />
      <span>500 <span className="impacto-periodo"> Últimos 6 anos</span></span>
    </div>
  </div>

  <div className="impacto-item">
    <strong className="impacto-titulo">Índice i10</strong>
    <div className="impacto-conteudo">
      <img src={book} alt="Índice i10" />
      <span> 50 <span className="impacto-periodo">Últimos 3 anos</span>
</span>

    </div>
    
<div className="links-item">
    <h3>Links Úteis</h3></div>
  <div className="links">
  
  <div className="lattes-container">
  <img src={lattes} alt="Lattes" className="lattes-icon" />

    <a href="https://lattes.cnpq.br/" target="_blank">Lattes</a></div>
    
  <div className="Orcid-container">
  <img src={la_orcid} alt="Orcid" className="la_orcid" />
    <a href="https://orcid.org/" target="_blank">ORCID</a></div>
  
    <a href="https://scholar.google.com.br/" target="_blank">Google Scholar</a>


 <div className="Vector-container">
  <img src={Vector} alt="ResearchGate" className="academicResearchGate"/>
    <a href="#" target="_blank">ResearchGate</a></div>
  </div>

</div>
  </div>

<div className="container"></div>
  <p>Aqui terá um texto conforme existe na plataforma utilizada atualmente,onde as informações contidas no currículo lattes passam a ser aqui.</p>
  </div>
</div>



  <div className="header-right">
        <Bell className="icone" />
        <img src={Ellipse15} alt="Perfil" className="perfil"
        />
      </div>
  </div>



);
}
