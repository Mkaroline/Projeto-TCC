import { useState } from "react";
import ResearchIcon from "../../assets/healthicons_integrated-data-and-research-outline-24px.svg";
import FiltroLista from "./FiltroPesquisadores";

export default function ProjetoPesquisa() {
  const [aberto, setAberto] = useState(false);

  return (
    <div style={{ display: "flex", width: "240px", flexDirection: "column", gap: "1px" }}>
      <h2
        onClick={() => setAberto(!aberto)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          cursor: "pointer",
          userSelect: "none",
          fontFamily: "Roboto Serif, serif",
          fontSize: "20px",
          fontWeight: 400,
          color: "#565F66",
        }}
      >
        <img src={ResearchIcon} alt="Projeto de Pesquisa" width={20} height={20} />
        Projeto de Pesquisa
      </h2>

      {aberto && (
        <FiltroLista
          titulo="Projeto de pesquisa"
          opcoes={[]}
          situacoes={[
            "Em andamento",
            "Concluído",
            "Cancelado",
          ]}
          mostrarDatas={true}
        />
      )}
    </div>
  );
}
