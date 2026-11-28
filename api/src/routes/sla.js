// RF13 — prazos de SLA por prioridade. O admin altera; o novo prazo vale para
// os chamados abertos DEPOIS da alteração (os prazos já são gravados na abertura).
const express = require("express");
const db = require("../db");
const { autenticar, exigirPerfil } = require("../mw/auth");
const { mapRegra } = require("../util/map");

const router = express.Router();
router.use(autenticar);

const ORDEM = { "Crítica": 0, "Alta": 1, "Média": 2, "Baixa": 3 };

// Lista as regras de SLA (todos os perfis autenticados podem consultar).
router.get("/", async (req, res) => {
  const { rows } = await db.query("SELECT * FROM regras_sla");
  res.json(rows.map(mapRegra).sort((a, b) => ORDEM[a.prioridade] - ORDEM[b.prioridade]));
});

// Altera o prazo de uma prioridade (apenas admin).
router.patch("/:prioridade", exigirPerfil("admin"), async (req, res) => {
  const prioridade = req.params.prioridade;
  const respMin = Number(req.body?.primeiraRespostaMin);
  const resolHoras = Number(req.body?.resolucaoHoras);
  if (!(respMin > 0) || !(resolHoras > 0)) return res.status(400).json({ erro: "Informe minutos de 1ª resposta e horas de resolução válidos." });
  const { rows } = await db.query(
    "UPDATE regras_sla SET primeira_resposta_min=$2, resolucao_horas=$3 WHERE prioridade=$1 RETURNING *",
    [prioridade, respMin, resolHoras]);
  if (!rows[0]) return res.status(404).json({ erro: "Prioridade inexistente." });
  res.json(mapRegra(rows[0]));
});

module.exports = router;
