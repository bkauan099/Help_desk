# PRD — MP Desk

**Documento de Requisitos do Produto · Versão Final (Entrega Final)**

| Campo | Valor |
| :--- | :--- |
| **Projeto** | MP Desk — Help Desk para Telemedicina Hospitalar |
| **Disciplina** | Desenvolvimento de Sistemas Web (EECP0036) · Turma 24N12 · 2026.2 |
| **Professor** | Renan Sousa Freire |
| **Versão do documento** | 3.0 (final) · 06/12/2026 |
| **Versão do sistema** | v1.0 (marcada com a tag `v1.0` no repositório) |
| **Repositório** | https://github.com/bkauan099/help_desk |
| **Integrantes** | Bruno Kauan Rodrigues Silva, Dorivan Cunha de Morais, Eduardo dos Santos Oliveira, Herick Vinícius Pinheiro da Conceição e Juan Pablo Furtado Mondego Macedo |

*Versão final do PRD, consolidando os 14 requisitos funcionais entregues, o back-end real (Express + PostgreSQL + WebSocket) e a matriz de rastreabilidade atualizada das 8 telas.*

---

## 1. Visão e problema

* **Contexto:** o MP Desk é um sistema web de *help desk* (central de chamados) para o suporte técnico das teleconsultas hospitalares. Médicos e equipe de enfermagem abrem chamados ao enfrentar falhas técnicas durante o atendimento remoto (áudio/vídeo, acesso, prescrição eletrônica, integração com o prontuário), e a equipe de TI recebe, prioriza, atende e resolve conforme prazos de SLA proporcionais ao impacto clínico.
* **Problema:** durante uma teleconsulta, uma falha técnica interrompe um atendimento de saúde em andamento. Hoje esses pedidos chegam por canais informais (telefone, mensagens), sem registro centralizado, sem priorização automática por urgência clínica e sem visibilidade do acompanhamento.
* **Proposta de valor:** centralizar a abertura e o atendimento de chamados de suporte em telemedicina, priorizando automaticamente incidentes com impacto clínico em curso e dando transparência de status e SLA para solicitantes, atendentes e gestores.

### Personas

| Persona | Quem é | O que precisa |
| :--- | :--- | :--- |
| **Solicitante** | Médico(a) ou equipe de enfermagem | Abrir chamados com evidências, acompanhar status, conversar com o suporte, avaliar e reabrir. |
| **Atendente** | Técnico(a) de TI (N1/N2) | Ver a fila por prioridade/SLA, assumir/reatribuir, interagir no histórico e publicar na base. |
| **Administrador** | Coordenação de TI | Gerenciar usuários e categorias, configurar prazos de SLA e acompanhar indicadores. |

---

## 2. Objetivos e métricas

| Objetivo | Como medir | Meta |
| :--- | :--- | :--- |
| **Cumprir prazos de atendimento (SLA)** | % de chamados resolvidos dentro do prazo | $\ge 85\%$ dentro do prazo |
| **Agilizar resposta a incidentes clínicos** | Tempo médio de 1ª resposta e de resolução | 1ª resposta $\le 15\text{ min}$ (Críticos) |
| **Aumentar a qualidade do suporte** | Média das notas (1 a 5) | Nota média $\ge 4,5$ |
| **Garantir rastreabilidade** | % de chamados com protocolo e histórico | $100\%$ registrados |

---

## 3. Escopo (entrega final)

* **Entregue:** autenticação por perfil (JWT); gestão de usuários; abertura de chamado com anexos e protocolo; categorização e cálculo automático de prioridade/SLA; fila com filtros e atribuição (inclusive automática); histórico de status; chat em tempo real (WebSocket); notificações; avaliação única; base de conhecimento; sugestão de artigos; dashboard de indicadores; administração de categorias e prazos de SLA; reabertura em 48h e fechamento automático. Tudo com back-end real (Express + PostgreSQL) — sem dados em memória.
* **Fora de escopo:** integração real com a plataforma externa de telemedicina e com o prontuário eletrônico; aplicativo móvel nativo.

---

## 4. Requisitos funcionais (RF) — todos entregues

| ID | Requisito (o sistema deve...) | Prioridade | Status |
| :--- | :--- | :--- | :--- |
| **RF01** | Autenticar por e-mail/senha e liberar telas/ações conforme o perfil. | Essencial | ✓ |
| **RF02** | Permitir ao admin cadastrar, editar e desativar usuários. | Importante | ✓ |
| **RF03** | Abrir chamado com anexos (até 3, 5 MB) e protocolo único `MPD-AAAA-NNNNN`. | Importante | ✓ |
| **RF04** | Calcular automaticamente prioridade e prazos de 1ª resposta e resolução. | Essencial | ✓ |
| **RF05** | Fila por prioridade/SLA e atribuição (inclui automática por especialidade/menor carga). | Essencial | ✓ |
| **RF06** | Registrar mudanças de status com data, hora e autor (só staff altera). | Essencial | ✓ |
| **RF07** | Troca de mensagens no chamado em tempo real, com autor/data/hora. | Essencial | ✓ |
| **RF08** | Notificar em tempo real novos chamados, status, mensagens e 80% do SLA. | Essencial | ✓ |
| **RF09** | Avaliar o chamado (1 a 5 + comentário), uma única vez. | Importante | ✓ |
| **RF10** | Publicar artigos na base e qualquer usuário buscá-los por palavra-chave. | Importante | ✓ |
| **RF11** | Sugerir artigos relacionados ao título digitado na abertura. | Desejável | ✓ |
| **RF12** | Dashboard do admin (status/categoria/prioridade, SLA, tempos, nota) com filtro por período. | Importante | ✓ |
| **RF13** | Cadastrar categorias e alterar prazos de SLA por prioridade. | Desejável | ✓ |
| **RF14** | Reabrir "Resolvido" em 48h e fechar automaticamente após o prazo. | Desejável | ✓ |

*6 essenciais + 5 importantes + 3 desejáveis = 14/14 entregues.*

### 4.1 Regra de prioridade e SLA

A prioridade vem da categoria e do impacto clínico (marcação "consulta em andamento"), e cada prioridade tem prazos de 1ª resposta e de resolução configuráveis pelo admin (RF13). A regra fica no servidor; o prazo é gravado na abertura do chamado.

| Prioridade | Quando | 1ª resposta | Resolução |
| :--- | :--- | :--- | :--- |
| **Crítica** | Impacto clínico em andamento | 15 min | 4 h |
| **Alta** | Bloqueio sem consulta em curso | 30 min | 8 h |
| **Média** | Impacto parcial | 60 min | 24 h |
| **Baixa** | Sem impacto imediato | 240 min | 72 h |

---

## 5. Requisitos não funcionais (RNF)

| ID | Qualidade | Requisito |
| :--- | :--- | :--- |
| **RNF01** | Desempenho | Telas em até 2 s; API em até 500 ms em 95% das requisições. |
| **RNF02** | Tempo real | Mensagens/notificações em até 2 s; WebSocket reconecta em até 10 s. |
| **RNF03** | Usabilidade | Abrir chamado em até 3 cliques; mensagens de erro claras em português. |
| **RNF04** | Acessibilidade | Checklist 7.1: contraste $\ge 4,5:1$, label em cada campo, teclado com foco visível, `alt` nas imagens informativas, responsivo; significado não só por cor; HTML semântico e `lang="pt-BR"`. |
| **RNF05** | Compatibilidade | Chrome, Firefox, Edge e Safari recentes; responsivo de 360 px a 1920 px. |
| **RNF06** | Privacidade (LGPD) | Guarda só o necessário; senha só em hash bcrypt; não guarda dado clínico de paciente; tráfego por HTTPS. |
| **RNF07** | Segurança | JWT com expiração; autorização no back-end em toda rota; validação no servidor; nenhuma chave no repositório nem no histórico (segredos só em `.env`). |
| **RNF08** | Robustez | Entrada vazia/inválida e falha de rede/API mostram mensagem clara, sem tela em branco nem erro no console. |
| **RNF09** | Manutenibilidade | Código em módulos (rotas/controllers/services); ambiente sobe com um comando (Docker Compose). |

---

## 6. Dados

Banco PostgreSQL com 7 tabelas; anexos como arquivo em volume e metadados no banco.

| Entidade | Resumo dos campos |
| :--- | :--- |
| **usuarios** | `id`, `nome`, `email` (único), `senha_hash`, `perfil`, `cargo`, `especialidade`, `ativo` |
| **categorias** | `id`, `nome`, `critico`, `especialidade`, `icon` |
| **regras_sla** | `prioridade`, `primeira_resposta_min`, `resolucao_horas` |
| **chamados** | `id`, `protocolo` (único), `titulo`, `descricao`, `categoria_id`, `solicitante_id`, `atendente_id`, `impacto_clinico`, `prioridade`, `status`, prazos e marcos de tempo, nota/comentário |
| **interacoes** | `id`, `chamado_id`, `autor_id`, `tipo`, `mensagem`, `criado_em` |
| **anexos** | `id`, `chamado_id`, `nome_original`, `tipo_mime`, `tamanho_bytes`, `caminho`, `enviado_em` |
| **kb_artigos** | `id`, `categoria`, `titulo`, `conteudo`, `autor_id`, `criado_em` (base de conhecimento - RF10) |

---

## 7. Arquitetura, telas e rastreabilidade

### 7.1 Arquitetura

* **Front-end:** SPA em React + Vite (na raiz do projeto, em `src/`), navegação por hash, consumindo a API via `services/api.js` e o tempo real via `services/ws.js`.
* **Back-end:** API Express (pasta `api/`) com JWT, bcrypt, upload (`multer`), WebSocket (chat/notificações) e job agendado para o fechamento automático (RF14).
* **Banco e Infra:** PostgreSQL e Docker Compose. A separação em dois serviços deixa as regras sensíveis (SLA, autorização, avaliação única, fechamento) no servidor.

### 7.2 Matriz de rastreabilidade (8 telas $\times$ RF) — final

| # | Tela | Arquivo | Rota | RFs |
| :--- | :--- | :--- | :--- | :--- |
| **1** | Login | `src/screens/Login.jsx` | `#login` | RF01 |
| **2** | Painel | `src/screens/Painel.jsx` | `#painel` | RF05 |
| **3** | Fila de chamados | `src/screens/Chamados.jsx` | `#fila` | RF05, RF06 |
| **4** | Abrir chamado | `src/screens/NovoChamado.jsx` | `#abrir` | RF03, RF04, RF11 |
| **5** | Detalhe do chamado | `src/screens/Detalhe.jsx` | `#detalhe` | RF06, RF07, RF08, RF09, RF14 |
| **6** | Base de conhecimento | `src/screens/Base.jsx` | `#base` | RF10, RF11 |
| **7** | Dashboard de indicadores | `src/screens/Relatorios.jsx` | `#relatorios` | RF12 |
| **8** | Gestão | `src/screens/Gestao.jsx` | `#gestao` | RF02, RF13 |

*RF08 (notificações) está no sino do topo (`components/Notifications.jsx`), presente em todas as telas.*

---

## 8. Fluxos principais

* **Abertura e priorização:** Login (RF01) $\rightarrow$ Abrir chamado com sugestões da base (RF11), categoria, anexos e "consulta em andamento" $\rightarrow$ sistema calcula prioridade e SLA (RF04) $\rightarrow$ gera protocolo com status "Aberto" (RF03).
* **Triagem e atendimento:** Fila por prioridade/SLA (RF05) $\rightarrow$ atendente assume ou atribuição automática $\rightarrow$ status "Em atendimento" registrado (RF06) $\rightarrow$ chat em tempo real (RF07) + alerta de 80% do SLA (RF08).
* **Encerramento:** "Resolvido" (RF06) $\rightarrow$ solicitante reabre em 48h ou o sistema fecha automaticamente (RF14) $\rightarrow$ avaliação única (RF09) $\rightarrow$ indicadores atualizam o dashboard (RF12).

---

## 9. Riscos e histórico

### Riscos

| Risco | Mitigação adotada |
| :--- | :--- |
| **Divergência no cálculo de SLA** | Regra centralizada no servidor, gravada na abertura do chamado. |
| **Falha no tempo real** | WebSocket com reconexão automática. |
| **Chave/segredo vazado no Git** | Segredos só em `.env` (fora do versionamento); apenas `.env.example` no repositório. |
| **Conflitos de merge perto do prazo** | Tarefas por arquivos independentes, commits pequenos e `git pull` antes de alterar. |

### Histórico de versões

| Versão | Data | Mudanças |
| :--- | :--- | :--- |
| **1.0** | 07/11/2026 | Escopo inicial e requisitos preliminares. |
| **2.0** | 15/11/2026 | Consolidação dos 14 RF, 9 RNF, modelo de dados e arquitetura/Docker. |
| **3.0 (final)** | 06/12/2026 | Entrega final: 14/14 RF entregues com back-end real; matriz de telas atualizada; base de conhecimento persistida (`kb_artigos`); acessibilidade (7.1) e robustez; versão marcada com a tag `v1.0`. |