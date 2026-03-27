import React, { useState } from "react"; 
import "./FiltroLista.css";
import { SlArrowDown, SlArrowUp } from "react-icons/sl";

interface Props {
  titulo?: string;
  opcoes: string[];
  situacoes?: string[];
  status?: string[];
  lotacoes?: string[];
  vinculos?: string[];
  atuacoes?: string[];

  tipoBolsa?: string[];
  nivelPQ?: string[];
  nivelDT?: string[];

  mostrarDatas?: boolean;
}

export default function FiltroLista({
  titulo,
  opcoes,
  situacoes,
  status,
  lotacoes,
  vinculos,
  atuacoes,
  tipoBolsa,
  nivelPQ,
  nivelDT,
  mostrarDatas,
}: Props) {
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState("");
  const [selecionados, setSelecionados] = useState<string[]>([]);

  const [situacaoSelecionada, setSituacaoSelecionada] = useState<string[]>([]);
  const [statusSelecionada, setStatusSelecionada] = useState<string[]>([]);
  const [lotacaoSelecionada, setLotacaoSelecionada] = useState<string[]>([]);
  const [vinculoSelecionado, setVinculoSelecionado] = useState<string[]>([]);
  const [atuacaoSelecionada, setAtuacaoSelecionada] = useState<string[]>([]);

  const [tipoBolsaSelecionado, setTipoBolsaSelecionado] = useState<string[]>([]);
  const [nivelPQSelecionado, setNivelPQSelecionado] = useState<string[]>([]);
  const [nivelDTSelecionado, setNivelDTSelecionado] = useState<string[]>([]);

  const toggleGenerico = (value: string, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter((prev) =>
      prev.includes(value)
        ? prev.filter((i) => i !== value)
        : [...prev, value]
    );
  };

  return (
    <div className="filtro-container">
      <button className="dropdown" onClick={() => setAberto(!aberto)}>
  {titulo}
  <span className="seta">
    {aberto ? <SlArrowUp /> : <SlArrowDown />}
  </span>
</button>


      {aberto && (
        <div className="dropdown-conteudo">
         
          <div className="campo-busca">
          
            <input
              type="text"
              placeholder={`Pesquisar ${titulo}`}
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          </div>

          <div className="lista-opcoes">
            {opcoes
              .filter((item) => item.toLowerCase().includes(busca.toLowerCase()))
              .map((item) => (
                <label key={item} className="opcao">
                  <input
                    type="checkbox"
                    checked={selecionados.includes(item)}
                    onChange={() => toggleGenerico(item, setSelecionados)}
                  />
                  {item}
                </label>
              ))}
          </div>

          {situacoes && (
            <div className="situacao-bloco">
              <h4>Situação</h4>
              {situacoes.map((item) => (
                <label key={item} className="opcao">
                  <input
                    type="checkbox"
                    checked={situacaoSelecionada.includes(item)}
                    onChange={() => toggleGenerico(item, setSituacaoSelecionada)}
                  />
                  {item}
                </label>
              ))}
            </div>
          )}

          {status && (
            <div className="s-bloco">
              <h4>Status</h4>
              {status.map((item) => (
                <label key={item} className="opcao">
                  <input
                    type="checkbox"
                    checked={statusSelecionada.includes(item)}
                    onChange={() => toggleGenerico(item, setStatusSelecionada)}
                  />
                  {item}
                </label>
              ))}
            </div>
          )}

          {lotacoes && (
            <div className="lotacao-bloco">
              <h4>Lotação</h4>
              {lotacoes.map((item) => (
                <label key={item} className="opcao">
                  <input
                    type="checkbox"
                    checked={lotacaoSelecionada.includes(item)}
                    onChange={() => toggleGenerico(item, setLotacaoSelecionada)}
                  />
                  {item}
                </label>
              ))}
            </div>
          )}

          {vinculos && (
            <div className="vinculo-bloco">
              <h4>Vínculo Atual</h4>
              {vinculos.map((item) => (
                <label key={item} className="opcao">
                  <input
                    type="checkbox"
                    checked={vinculoSelecionado.includes(item)}
                    onChange={() => toggleGenerico(item, setVinculoSelecionado)}
                  />
                  {item}
                </label>
              ))}
            </div>
          )}

          {atuacoes && (
            <div className="atuacao-bloco">
              <h4>Atuação Acadêmica</h4>
              {atuacoes.map((item) => (
                <label key={item} className="opcao">
                  <input
                    type="checkbox"
                    checked={atuacaoSelecionada.includes(item)}
                    onChange={() => toggleGenerico(item, setAtuacaoSelecionada)}
                  />
                  {item}
                </label>
              ))}
            </div>
          )}

          {tipoBolsa && (
            <div className="bolsa-bloco">
              <h4>Tipo de Bolsa</h4>
              {tipoBolsa.map((item) => (
                <label key={item} className="opcao">
                  <input
                    type="checkbox"
                    checked={tipoBolsaSelecionado.includes(item)}
                    onChange={() => toggleGenerico(item, setTipoBolsaSelecionado)}
                  />
                  {item}
                </label>
              ))}
            </div>
          )}

          {nivelPQ && (
            <div className="pq-bloco">
              <h4>Nível PQ</h4>
              {nivelPQ.map((item) => (
                <label key={item} className="opcao">
                  <input
                    type="checkbox"
                    checked={nivelPQSelecionado.includes(item)}
                    onChange={() => toggleGenerico(item, setNivelPQSelecionado)}
                  />
                  {item}
                </label>
              ))}
            </div>
          )}

          {nivelDT && (
            <div className="dt-bloco">
              <h4>Nível DT</h4>
              {nivelDT.map((item) => (
                <label key={item} className="opcao">
                  <input
                    type="checkbox"
                    checked={nivelDTSelecionado.includes(item)}
                    onChange={() => toggleGenerico(item, setNivelDTSelecionado)}
                  />
                  {item}
                </label>
              ))}
            </div>
          )}

          {mostrarDatas && (
            <div className="datas-bloco">
              <div className="campo-data">
                <label>Data inicial:</label>
                <input type="date" />
              </div>

              <div className="campo-data">
                <label>Data final:</label>
                <input type="date" />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
