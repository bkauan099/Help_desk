import { useState, useEffect } from "react";
import Icon from "../components/Icon.jsx";
import { api } from "../services/api";
import { selo } from "../data/requisitos";

const PERFIS = ["solicitante", "atendente", "admin"];
const vazio = { nome: "", email: "", senha: "", perfil: "solicitante", cargo: "", especialidade: "" };

export default function Gestao() {
  const [aba, setAba] = useState("usuarios");
  const [lista, setLista] = useState([]);
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState(vazio);
  const [editId, setEditId] = useState(null);
  const [erro, setErro] = useState("");
  const [cat, setCat] = useState({ nome: "", critico: false, especialidade: "", icon: "tag" });
  const [regras, setRegras] = useState([]);            // RF13
  const [okMsg, setOkMsg] = useState("");
  const [salvando, setSalvando] = useState(false);     // trava botões durante o envio

  const carregar = () => {
    api.usuarios().then(setLista).catch(() => {});
    api.categorias().then(setCats).catch(() => {});
    api.regrasSla().then(setRegras).catch(() => {});
  };
  useEffect(carregar, []);

  const editarRegra = (prio, campo, valor) => setRegras((rs) => rs.map((r) => r.prioridade === prio ? { ...r, [campo]: valor } : r));
  async function salvarRegra(r) {
    setErro(""); setOkMsg(""); setSalvando(true);
    try {
      await api.salvarRegraSla(r.prioridade, { primeiraRespostaMin: Number(r.primeiraRespostaMin), resolucaoHoras: Number(r.resolucaoHoras) });
      setOkMsg(`Prazo de SLA da prioridade ${r.prioridade} atualizado.`);
    } catch (e) { setErro(e.message); }
    finally { setSalvando(false); }
  }

  function editar(u) { setEditId(u.id); setForm({ ...vazio, ...u, senha: "" }); setErro(""); window.scrollTo(0, 0); }
  function limpar() { setEditId(null); setForm(vazio); setErro(""); }

  async function salvar() {
    setErro(""); setOkMsg("");
    if (!editId && !form.senha) { setErro("Defina uma senha para o novo usuário."); return; }
    setSalvando(true);
    try {
      const d = { nome: form.nome.trim(), email: form.email.trim(), perfil: form.perfil, cargo: form.cargo, especialidade: form.especialidade || null };
      if (form.senha) d.senha = form.senha;
      const edit = !!editId;
      if (edit) await api.editarUsuario(editId, d);
      else await api.criarUsuario(d);
      setOkMsg(edit ? "Usuário atualizado." : "Usuário criado.");
      limpar(); carregar();
    } catch (e) { setErro(e.message); } // e-mail duplicado → 409
    finally { setSalvando(false); }
  }
  const alternar = async (u) => { setErro(""); setOkMsg(""); try { await api.ativarUsuario(u.id, !u.ativo); setOkMsg(u.ativo === false ? "Usuário reativado." : "Usuário desativado."); carregar(); } catch (e) { setErro(e.message); } };

  async function salvarCat() {
    setErro(""); setOkMsg("");
    if (cat.nome.trim().length < 2) { setErro("Informe o nome da categoria."); return; }
    setSalvando(true);
    try { await api.criarCategoria({ ...cat, nome: cat.nome.trim() }); setCat({ nome: "", critico: false, especialidade: "", icon: "tag" }); setOkMsg("Categoria adicionada."); carregar(); }
    catch (e) { setErro(e.message); }
    finally { setSalvando(false); }
  }

  return (
    <>
      <div className="pagehead"><div><h1>Gestão</h1><p>Administração de usuários e categorias do sistema.</p></div></div>

      <div className="chips">
        <button className={`chip ${aba === "usuarios" ? "on" : ""}`} onClick={() => { setAba("usuarios"); setOkMsg(""); }}>Usuários</button>
        <button className={`chip ${aba === "categorias" ? "on" : ""}`} onClick={() => { setAba("categorias"); setOkMsg(""); }}>Categorias</button>
        <button className={`chip ${aba === "sla" ? "on" : ""}`} onClick={() => { setAba("sla"); setErro(""); }}>Prazos de SLA</button>
      </div>

      {erro && <p style={{ background: "#fde7e3", color: "#b4301a", padding: "8px 11px", borderRadius: 8, fontWeight: 600, fontSize: 12.5 }} role="alert">{erro}</p>}
      {okMsg && <p style={{ background: "#e4f6e9", color: "#1f7a46", padding: "8px 11px", borderRadius: 8, fontWeight: 600, fontSize: 12.5 }}>{okMsg}</p>}

      {aba === "usuarios" && (
        <div className="gestao-grid">
          <div className="card pad" style={{ display: "grid", gap: 11, alignContent: "start" }}>
            <strong style={{ color: "#163a52" }}>{editId ? "Editar usuário" : "Novo usuário"}</strong>
            <div><label htmlFor="u-nome">Nome</label><input id="u-nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} /></div>
            <div><label htmlFor="u-email">E-mail</label><input id="u-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
            <div><label htmlFor="u-senha">Senha {editId && <span style={{ color: "#6b7280", fontWeight: 400 }}>(deixe em branco p/ manter)</span>}</label>
              <input id="u-senha" type="password" value={form.senha} onChange={(e) => setForm({ ...form, senha: e.target.value })} /></div>
            <div><label htmlFor="u-perfil">Perfil</label>
              <select id="u-perfil" value={form.perfil} onChange={(e) => setForm({ ...form, perfil: e.target.value })}>
                {PERFIS.map((p) => <option key={p} value={p}>{p}</option>)}
              </select></div>
            <div><label htmlFor="u-cargo">Cargo</label><input id="u-cargo" value={form.cargo} onChange={(e) => setForm({ ...form, cargo: e.target.value })} placeholder="ex.: Suporte N2" /></div>
            {form.perfil === "atendente" && (
              <div><label htmlFor="u-esp">Especialidade</label><input id="u-esp" value={form.especialidade || ""} onChange={(e) => setForm({ ...form, especialidade: e.target.value })} placeholder="ex.: Infraestrutura" /></div>
            )}
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn" onClick={salvar} disabled={salvando}>{salvando ? "Salvando…" : editId ? "Salvar" : "Criar"}</button>
              {editId && <button className="btn sec" onClick={limpar}>Cancelar</button>}
            </div>
          </div>

          <div className="card">
            <div className="tablewrap">
            <table>
              <thead><tr><th>Nome</th><th>Perfil</th><th>Cargo</th><th>Situação</th><th></th></tr></thead>
              <tbody>
                {lista.map((u) => (
                  <tr key={u.id} style={{ cursor: "default", opacity: u.ativo === false ? .55 : 1 }}>
                    <td><strong>{u.nome}</strong><br /><span style={{ color: "#64748b", fontSize: 12 }}>{u.email}</span></td>
                    <td><span className="badge st-andamento">{u.perfil}</span></td>
                    <td>{u.cargo || "—"}</td>
                    <td>{u.ativo === false ? <span className="badge st-fechado">desativado</span> : <span className="badge st-resolvido">ativo</span>}</td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <button className="btn sec sm" onClick={() => editar(u)}>editar</button>{" "}
                      <button className="btn sec sm" onClick={() => alternar(u)}>{u.ativo === false ? "reativar" : "desativar"}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      )}

      {aba === "categorias" && (
        <div className="gestao-grid">
          <div className="card pad" style={{ display: "grid", gap: 11, alignContent: "start" }}>
            <strong style={{ color: "#163a52" }}>Nova categoria</strong>
            <div><label htmlFor="c-nome">Nome</label><input id="c-nome" value={cat.nome} onChange={(e) => setCat({ ...cat, nome: e.target.value })} /></div>
            <div><label htmlFor="c-esp">Especialidade do atendimento</label><input id="c-esp" value={cat.especialidade} onChange={(e) => setCat({ ...cat, especialidade: e.target.value })} placeholder="ex.: Aplicações" /></div>
            <label style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 500 }}>
              <input type="checkbox" style={{ width: 16, height: 16 }} checked={cat.critico} onChange={(e) => setCat({ ...cat, critico: e.target.checked })} />
              Pode gerar prioridade crítica
            </label>
            <button className="btn" onClick={salvarCat} disabled={salvando}><Icon name="plus" size={15} /> {salvando ? "Adicionando…" : "Adicionar"}</button>
          </div>
          <div className="card">
            <div className="tablewrap">
            <table>
              <thead><tr><th>Categoria</th><th>Especialidade</th><th>Crítica</th></tr></thead>
              <tbody>
                {cats.map((c) => (
                  <tr key={c.id} style={{ cursor: "default" }}>
                    <td><strong>{c.nome}</strong></td>
                    <td>{c.especialidade || "—"}</td>
                    <td>{c.critico ? <span className="badge prio-crit">sim</span> : <span className="badge prio-baixa">não</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>
      )}

      {aba === "sla" && (
        <div className="card" style={{ maxWidth: 620 }}>
          <div style={{ padding: "12px 14px", borderBottom: "1px solid #e7ecf1" }}>
            <strong style={{ color: "#163a52" }}>Prazos de SLA por prioridade</strong>
            <div style={{ fontSize: 12.5, color: "#64748b", marginTop: 2 }}>O novo prazo vale para os chamados abertos depois da alteração.</div>
          </div>
          <div className="tablewrap">
          <table>
            <thead><tr><th>Prioridade</th><th>1ª resposta (min)</th><th>Resolução (horas)</th><th></th></tr></thead>
            <tbody>
              {regras.map((r) => (
                <tr key={r.prioridade} style={{ cursor: "default" }}>
                  <td><span className={`badge prio-${{ "Crítica": "crit", "Alta": "alta", "Média": "media", "Baixa": "baixa" }[r.prioridade]}`}>{r.prioridade}</span></td>
                  <td><input type="number" min="1" style={{ width: 90 }} value={r.primeiraRespostaMin} aria-label={`1ª resposta em minutos — prioridade ${r.prioridade}`}
                    onChange={(e) => editarRegra(r.prioridade, "primeiraRespostaMin", e.target.value)} /></td>
                  <td><input type="number" min="1" style={{ width: 90 }} value={r.resolucaoHoras} aria-label={`Resolução em horas — prioridade ${r.prioridade}`}
                    onChange={(e) => editarRegra(r.prioridade, "resolucaoHoras", e.target.value)} /></td>
                  <td><button className="btn sm" onClick={() => salvarRegra(r)} disabled={salvando}>Salvar</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      )}

      <div className="selo">{selo("gestao").map((s) => <span key={s}>{s}</span>)}</div>
    </>
  );
}
