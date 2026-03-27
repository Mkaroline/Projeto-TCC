import { useState } from "react";
import ReportIcon from "../../assets/carbon_report.svg";
import FiltroLista from "./FiltroPesquisadores";

export default function ProducaoCientifica() {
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
        <img src={ReportIcon} alt="Produção científica" width={20} height={20} />
        Produção Científica
      </h2>

      {aberto && (
        <FiltroLista 
          titulo="Produções"
          opcoes={[
            "Artigos",
            "Livros",
            "Capítulos",
            "Trabalhos em evento",
            "Patentes",
            "Softwares"
          ]}
          mostrarDatas={true}
          status={[
            "Publicado",
            "Submetido",
            "Em revisão"
          ]}
        />
      )}
    </div>
  );
}
