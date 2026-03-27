import { useState } from "react";
import FiltroLista from "./FiltroPesquisadores";
import shareKnowledgeIcon from "../../assets/hugeicons_share-knowledge.svg";

export default function AreaAtuacao() {
  const [aberto, setAberto] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        width: "240px",
        flexDirection: "column",
        gap: "1px"
      }}
    >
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
          color: "#565F66"
        }}
      >
        <img
          src={shareKnowledgeIcon}
          alt="Área de atuação"
          style={{ width: "20px", height: "20px" }}
        />
        Área de atuação
      </h2>

      {aberto && (
        <FiltroLista
          titulo="Escolha a área de atuação"
          opcoes={[
            "Ciências Agrárias",
            "Ciências Biológicas",
            "Ciências da Saúde",
            "Ciências Exatas e da Terra",
            "Ciências Humanas",
            "Ciências Sociais Aplicadas",
            "Engenharias",
            "Linguística, Letras e Artes",
            "Outras",
            "Tecnologias",
            "Não informado"
          ]}
        
        />
        
      )}
    </div>
    
  );
}
