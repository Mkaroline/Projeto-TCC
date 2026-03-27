import { useState } from "react";
import { FolderSearch } from "lucide-react";
import FiltroLista from "../Filtros/FiltroPesquisadores";

export default function DiretorioGruposPesquisa() {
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
      <h2
        onClick={() => setAberto(!aberto)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          justifyContent: "center",
          cursor: "pointer",
          fontFamily: "Roboto Serif, serif",
          fontSize: "20px",
          fontWeight: 400,
          color: "#565F66",
          userSelect: "none",
        }}
      >
        <FolderSearch size={20} />
        Diretório de Grupos de Pesquisa
      </h2>

      {aberto && (
        <>
          <div className="campo-busca">
            <input
              type="text"
              placeholder="Digite o nome do grupo"
            />
          </div>

          <h3 className="filtros-secao-titulo">Situação</h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "6px",
            }}
          >
            {[
              "Certificado",
              "Em preenchimento",
              "Excluído",
              "Aguardando certificação",
            ].map((item) => (
              <label key={item} className="opcao">
                <input type="checkbox" />
                {item}
              </label>
            ))}
          </div>

          <h3 className="filtros-secao-titulo">Área de Conhecimento</h3>

          <FiltroLista titulo="Área predominante" opcoes={[]} />
          <FiltroLista titulo="Área das linhas de pesquisa" opcoes={[]} />

          <h3 className="filtros-secao-titulo">Integrantes</h3>
          <FiltroLista titulo="Nome do integrante" opcoes={[]} />

          <h3 className="filtros-secao-titulo">Formação</h3>
          <FiltroLista
            titulo="Formação"
            opcoes={[
              "Concluída",
              "Em andamento",
              "Ambos",
              "Titulação máxima",
            ]}
          />
        </>
      )}
    </div>
  );
}
