import { useState } from "react";
import { FaUniversity } from "react-icons/fa";
import FiltroLista from "./FiltroPesquisadores";

export default function VinculacaoInstitucional() {
  const [aberto, setAberto] = useState(false);

  return (
    <div
      style={{
        display: "flex",
        width: "240px",
        flexDirection: "column",
        gap: "6px",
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
        <FaUniversity size={20} />
        Vinculação Institucional
      </h2>

      {aberto && (
        <>
          <FiltroLista
            titulo="Lotação"
            opcoes={[
              "Departamento",
              "Centro",
              "Campus",
              "Unidade Administrativa",
            ]}
          />

          <FiltroLista
            titulo="Vínculo Atual"
            opcoes={[
              "Servidor efetivo",
              "Professor substituto",
              "Técnico administrativo",
              "Bolsista",
            ]}
          />

          <FiltroLista
            titulo="Atuação Acadêmica"
            opcoes={[
              "Ensino",
              "Pesquisa",
              "Extensão",
              "Gestão",
            ]}
          />

          {/* Período */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <span
              style={{
                fontSize: "14px",
                color: "#565F66",
                fontFamily: "Roboto, sans-serif",
              }}
            >
              Período
            </span>

            <div style={{ display: "flex", gap: "6px" }}>
              <input
                type="date"
                style={{
                  width: "100%",
                  padding: "6px",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                }}
              />
              <input
                type="date"
                style={{
                  width: "100%",
                  padding: "6px",
                  borderRadius: "4px",
                  border: "1px solid #ccc",
                }}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
