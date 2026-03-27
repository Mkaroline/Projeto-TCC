import { useState } from "react";
import LattesIcon from "../../assets/academicons_lattes.svg";
import FiltroLista from "./FiltroPesquisadores";

export default function PesquisaCurriculoLattes() {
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
        <img src={LattesIcon} alt="Currículo Lattes" style={{ width: 20, height: 20 }} />
        Pesquisa Currículo Lattes
      </h2>

      {aberto && (
        <>
          <FiltroLista
            titulo="Pesquisar no Lattes"
            opcoes={["Formação"]}
            status={[
              "Concluída",
              "Em andamento",
              "Ambos"
            ]}
          />

          <FiltroLista
            titulo="Participação em Projeto como"
            opcoes={[
              "Coordenador",
              "Participante"
            ]}
          />

          <FiltroLista
            titulo="Atividades Técnicas"
            opcoes={[
              "Revisor de periódico",
              "Membro de comitê"
            ]}
          />
        </>
      )}
    </div>
  );
}
