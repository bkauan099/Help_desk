const http = require("http");
const app = require("./app");
const db = require("./db");
const { init } = require("./ws");
const { mapChamado } = require("./util/map");
const { port } = require("./config");

const server = http.createServer(app);
const staffIds = async () => (await db.query(
  "SELECT id FROM usuarios WHERE perfil IN ('atendente','admin') AND ativo = TRUE")).rows.map((r) => r.id);

app.locals.ws = init(server, staffIds);

// RF14 — fecha automaticamente os chamados "Resolvido" sem reabertura após 48 h.
async function fecharVencidos() {
  const { rows } = await db.query(
    `UPDATE chamados SET status='Fechado', fechado_em=now(), atualizado_em=now()
     WHERE status='Resolvido' AND resolvido_em < now() - interval '48 hours' RETURNING *`);
  if (!rows.length) return;
  const ids = await staffIds();
  for (const ch of rows) {
    await db.query("INSERT INTO interacoes (chamado_id,autor_id,tipo,mensagem) VALUES ($1,NULL,'sys',$2)",
      [ch.id, "Fechado automaticamente (48 h sem reabertura)"]);
    app.locals.ws.emitir({ tipo: "chamado_atualizado", chamado: mapChamado(ch) },
      { solicitanteId: ch.solicitante_id, atendenteId: ch.atendente_id, staffIds: ids });
  }
}
setInterval(() => fecharVencidos().catch((e) => console.error("auto-fechar:", e)), 10 * 60 * 1000);

server.listen(port, () => {
  console.log(`MP Desk API em http://localhost:${port}`);
  console.log(`WebSocket (chat) em ws://localhost:${port}/ws?token=SEU_TOKEN`);
});
