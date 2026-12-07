import { useState, useRef, useEffect } from "react";
import Icon from "../components/Icon.jsx";
import { PrioBadge, StatusBadge, Avatar } from "../components/Badge.jsx";
import { api } from "../services/api";
import { userById, atendentes } from "../data/usuarios";
import { catById } from "../data/categorias";
import { dataHora, slaInfo } from "../lib/format";
import { selo } from "../data/requisitos";

const STATUS_OPCOES = ["Em atendimento", "Aguardando", "Resolvido", "Fechado"];
const origem = api.base.replace(/\/api$/, "");

export default function Detalhe({ t, user, ehStaff, voltar, enviarMsg, assumir, reatribuir, mudarStatus, avaliar, reabrir }) {
  const [texto, setTexto] = useState("");
  const [erro, setErro] = useState("");
  const [nota, setNota] = useState(0);
  const [coment, setComent] = useState("");
  const [avaliando, setAvaliando] = useState(false);
  const [reabrindo, setReabrindo] = useState(false);
  const fim = useRef(null);

  useEffect(() => { fim.current?.scrollIntoView({ behavior: "smooth" }); }, [t?.interacoes?.length]);

  if (!t) return <div className="loading">Carregando chamado…</div>;

  const solic = userById(t.solicitanteId);
  const atend = t.atendenteId ? userById(t.atendenteId) : null;
  const sla = slaInfo(t);
  const encerrado = t.status === "Fechado";
  const souSolic = t.solicitanteId === user.id;
  // RF14 — solicitante reabre um "Resolvido" em até 48 h
  const podeReabrir = souSolic && t.status === "Resolvido" && t.resolvidoEm && (Date.now() - new Date(t.resolvidoEm)) <= 48 * 3600000;

  async function acao(fn) { setErro(""); try { await fn(); } catch (e) { setErro(e.message); } }
  async function enviar() {
    const m = texto.trim(); if (!m) return;
    setTexto(""); setErro("");
    try { await enviarMsg(t.id, m); } catch (e) { setErro(e.message); setTexto(m); }
  }

  return (
    <>
      <div className="pagehead">
        <div>
          <h1 style={{ display: "flex", alignItems: "center", gap: 10 }}>{t.titulo} <PrioBadge p={t.prioridade} /></h1>
          <p><span className="proto">{t.protocolo}</span> · {catById(t.catId).nome} · aberto por {solic.nome}</p>
        </div>
        <button className="btn sec" onClick={voltar}>Voltar</button>
      </div>

      <div className="detail">
        <div className="card pad">
          <p style={{ marginTop: 0, color: "#334155" }}>{t.descricao}</p>

          {t.anexos?.length > 0 && (
            <div style={{ margin: "4px 0 14px" }}>
              {t.anexos.map((a) => (
                <a className="anexo" key={a.id || a.nome} href={origem + a.url} target="_blank" rel="noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
                  <Icon name="clip" size={14} /><span style={{ flex: 1 }}>{a.nome}</span>
                  <span style={{ color: "#64748b" }}>abrir</span>
                </a>
              ))}
            </div>
          )}

          <hr style={{ border: 0, borderTop: "1px solid #e2e8f0", margin: "6px 0 14px" }} />

          <div className="thread">
            {(t.interacoes || []).map((it, i) => {
              if (it.tipo === "sys") return <div className="msg sys" key={i}>{it.mensagem} · {dataHora(it.data)}</div>;
              const mine = it.autorId === user.id;
              return (
                <div className={`msg ${mine ? "mine" : "theirs"}`} key={i}>
                  <div className="meta">{mine ? "Você" : (it.autorNome || "—")} · {dataHora(it.data)}</div>
                  {it.mensagem}
                </div>
              );
            })}
            {(t.interacoes || []).filter((x) => x.tipo === "msg").length === 0 && (
              <div className="empty" style={{ padding: 20 }}>Nenhuma mensagem ainda.</div>
            )}
            <div ref={fim} />
          </div>

          {!encerrado && (
            <div className="composer">
              <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Escreva uma mensagem…" aria-label="Escreva uma mensagem"
                onKeyDown={(e) => { if (e.key === "Enter") enviar(); }} />
              <button className="btn" onClick={enviar}><Icon name="send" size={16} /> Enviar</button>
            </div>
          )}
          {erro && <p style={{ color: "#b4301a", fontSize: 12.5, fontWeight: 600, marginTop: 8 }} role="alert">{erro}</p>}

          {/* Avaliação (RF09) */}
          {souSolic && ["Resolvido", "Fechado"].includes(t.status) && (
            <div className="prev" style={{ marginTop: 16 }}>
              {t.avaliacao ? (
                <div>Você avaliou: <strong>{"★".repeat(t.avaliacao.nota)}{"☆".repeat(5 - t.avaliacao.nota)}</strong>
                  {t.avaliacao.comentario && <div style={{ color: "#64748b", marginTop: 4 }}>“{t.avaliacao.comentario}”</div>}</div>
              ) : (
                <div>
                  <label id="aval-label">Avalie o atendimento</label>
                  <div className="stars" role="group" aria-labelledby="aval-label">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} onClick={() => setNota(n)} title={`${n} estrela(s)`} aria-label={`${n} estrela(s)`} aria-pressed={n <= nota}
                        style={{ color: n <= nota ? "#e8a400" : "#cbd5e1", fontSize: 24, lineHeight: 1 }}>
                        {n <= nota ? "★" : "☆"}
                      </button>
                    ))}
                    <span style={{ marginLeft: 8, color: "#64748b" }}>{nota ? `${nota}/5` : ""}</span>
                  </div>
                  <textarea rows={2} style={{ marginTop: 8 }} placeholder="Comentário (opcional)" value={coment} onChange={(e) => setComent(e.target.value)} />
                  <button className="btn orange sm" style={{ marginTop: 8 }} disabled={!nota || avaliando}
                    onClick={() => { if (avaliando) return; setAvaliando(true); acao(() => avaliar(t.id, nota, coment.trim())).finally(() => setAvaliando(false)); }}>
                    {avaliando ? "Enviando…" : "Enviar avaliação"}</button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Lateral */}
        <div className="card side">
          <div className="bloco"><div className="k">Status</div><div className="vv"><StatusBadge s={t.status} /></div></div>
          <div className="bloco"><div className="k">SLA de resolução</div>
            <div className="vv" style={{ color: sla.estado === "ruim" ? "#d4391f" : sla.estado === "alerta" ? "#8a6400" : "#0f7a40" }}>{sla.txt}</div>
            <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>prazo: {dataHora(t.prazoResolucao)}</div></div>
          <div className="bloco"><div className="k">Solicitante</div>
            <div className="vv row-usr" style={{ marginTop: 4 }}><Avatar u={solic} size={28} /> {solic.nome}</div></div>
          <div className="bloco"><div className="k">Responsável</div>
            <div className="vv row-usr" style={{ marginTop: 4 }}>
              {atend ? <><Avatar u={atend} size={28} /> {atend.nome}</> : <span style={{ color: "#6b7280" }}>não atribuído</span>}</div></div>

          {podeReabrir && (
            <div className="bloco">
              <div className="k">Problema não resolvido?</div>
              <div style={{ fontSize: 12, color: "#64748b", margin: "2px 0 8px" }}>Você pode reabrir este chamado em até 48 h. Depois disso, ele é fechado automaticamente.</div>
              <button className="btn orange sm" style={{ width: "100%" }} disabled={reabrindo}
                onClick={() => { if (reabrindo) return; setReabrindo(true); acao(() => reabrir(t.id)).finally(() => setReabrindo(false)); }}>
                <Icon name="undo" size={15} /> {reabrindo ? "Reabrindo…" : "Reabrir chamado"}</button>
            </div>
          )}

          {ehStaff && !encerrado && (
            <div className="bloco" style={{ display: "grid", gap: 10 }}>
              {!t.atendenteId && <button className="btn" onClick={() => acao(() => assumir(t.id))}>Assumir chamado</button>}
              <div>
                <label htmlFor="d-atrib">Atribuir a (RF05)</label>
                <select id="d-atrib" value={t.atendenteId || ""} onChange={(e) => acao(() => reatribuir(t.id, Number(e.target.value)))}>
                  <option value="" disabled>Escolher atendente…</option>
                  {atendentes().map((a) => <option key={a.id} value={a.id}>{a.nome} · {a.especialidade || "geral"}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="d-status">Mudar status (RF06)</label>
                <select id="d-status" value="" onChange={(e) => { const v = e.target.value; if (v) acao(() => mudarStatus(t.id, v)); }}>
                  <option value="">Selecionar…</option>
                  {STATUS_OPCOES.filter((s) => s !== t.status).map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="selo">{selo("detalhe").map((s) => <span key={s}>{s}</span>)}</div>
    </>
  );
}
