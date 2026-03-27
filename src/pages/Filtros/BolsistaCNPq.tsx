import { useState } from "react";
import PinIcon from "../../assets/lucide_pin.svg";
import FiltroLista from "./FiltroPesquisadores";

export default function BolsistasCNPq() {
  const [aberto, setAberto] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        width: "240px",
        flexDirection: "column",
        gap: "8px",
      }}
    >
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
        }}
      >
        <img src={PinIcon} alt="Bolsistas CNPq" width={20} height={20} />
        Bolsistas CNPq
      </h2>

      {aberto && (
        <>
          {/* Produções */}
          <FiltroLista
            titulo="Produções"
            opcoes={[
              "Produtividade em Pesquisa (PQ)",
              "Desenvolvimento Tecnológico (DT)",
              "DTI",
              "Extensão no País (EXP)",
            ]}
            mostrarBusca={false}
          />

          {/* Nível PQ */}
          <FiltroLista
            titulo="Nível PQ"
            opcoes={[
              "1A",
              "1B",
              "1C",
              "1D",
            ]}
            mostrarBusca={false}
          />

          {/* Nível DT */}
          <FiltroLista
            titulo="Nível DT"
            opcoes={[
              "2",
            ]}
            mostrarBusca={false}
          />
          <FiltroLista
            titulo="Status"
            opcoes={[
              "Ativo",
              "Inativo",
              "Todos",
            ]}
            mostrarBusca={false}
          />
        </>
      )}
    </div>
  );
}
