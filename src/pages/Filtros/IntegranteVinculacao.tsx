import { useState } from "react";
import { FaUniversity } from "react-icons/fa";
import FiltroLista from "../Filtros/FiltroPesquisadores";

export default function IntegrantesVinculacao() {
  const [aberto, setAberto] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        width: "260px",
        flexDirection: "column",
        gap: "8px",
      }}
    >
      {/* TÍTULO PRINCIPAL */}
      <h2
        onClick={() => setAberto(!aberto)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: "pointer",
          fontFamily: "Roboto Serif, serif",
          fontSize: "20px",
          fontWeight: 400,
          color: "#565F66",
          userSelect: "none",
        }}
      >
        <FaUniversity size={20} />
        Integrantes por Vinculação
      </h2>

      {aberto && (
        <>
         
          <FiltroLista
            titulo="Grupos de Pesquisa"
            opcoes={[]}
          />

        
          <h3 className="filtros-secao-titulo">Lotação Institucional</h3>

          <FiltroLista
            titulo="Departamento / Unidade"
            opcoes={[]}
          />

          <FiltroLista
            titulo="Instituição"
            opcoes={[]}
          />

          {/* Perfil Acadêmico */}
          <h3 className="filtros-secao-titulo">Perfil Acadêmico</h3>

          <FiltroLista
            titulo="Curso de atuação"
            opcoes={[]}
          />

          <FiltroLista
            titulo="Perfil no curso"
            opcoes={[]}
          />

          <FiltroLista
            titulo="Titulação máxima"
            opcoes={[]}
          />

          {/* Vinculação Institucional */}
          <h3 className="filtros-secao-titulo">Vinculação Institucional</h3>

          <FiltroLista
            titulo="Perfil institucional"
            opcoes={[]}
          />

          <FiltroLista
            titulo="Enquadramento funcional"
            opcoes={[]}
          />

          <FiltroLista
            titulo="Regime de trabalho"
            opcoes={[]}
          />

          <FiltroLista
            titulo="Vínculo"
            opcoes={[]}
          />

          {/* Período de Atuação */}
          <h3 className="filtros-secao-titulo">Período de Atuação</h3>

          <FiltroLista
            titulo="Período"
            opcoes={[]}
            mostrarDatas
          />
        </>
      )}
    </div>
  );
}
