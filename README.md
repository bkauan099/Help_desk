# MP Desk — Help Desk para Telemedicina Hospitalar

Versão final (**v1.0**) do sistema **MP Desk**, uma central de chamados (help desk)
para o suporte técnico das teleconsultas hospitalares. Médicos e equipe de
enfermagem abrem chamados quando enfrentam falhas técnicas durante o atendimento
remoto (áudio/vídeo, acesso, prescrição eletrônica, integração com o prontuário),
e a equipe de TI recebe, prioriza, atende e resolve conforme prazos de SLA
proporcionais ao impacto clínico.

São **8 telas** funcionais, cada uma indicando os **requisitos funcionais (RF)**
que atende — em ligação direta com o PRD (`docs/PRD2.md`).

> Disciplina: Desenvolvimento de Sistemas Web (EECP0036) · 2026.2
> Integrantes: Bruno Kauan Rodrigues Silva · Dorivan Cunha de Morais ·
> Eduardo dos Santos Oliveira · Herick Vinicius Pinheiro da Conceição ·
> Juan Pablo Furtado Mondego Macedo

---

## Tecnologias utilizadas

* **Front-end:** React + Vite (SPA, navegação por *hash*), na **raiz** do projeto (`src/`).
* **Back-end:** Node.js + Express, autenticação por **JWT** (senhas em hash **bcrypt**),
  upload de anexos com **multer** e chat/notificações em tempo real por **WebSocket** (`ws`) — na pasta `api/`.
* **Banco de dados:** PostgreSQL (modelo relacional com 7 tabelas, scripts de *migration* e *seed*).
* **Infraestrutura:** Docker e Docker Compose (sobem banco + API com um comando).

---

## Principais funcionalidades (RF01–RF14)

* **Autenticação e controle de acesso (JWT):** login com perfis **Solicitante**, **Atendente** e **Administrador** (RF01).
* **Gestão de usuários:** admin cadastra, edita e desativa usuários (RF02).
* **Abertura de chamados com anexos:** protocolo único `MPD-AAAA-NNNNN`, até 3 anexos (imagem/PDF, 5 MB) (RF03).
* **Prioridade e SLA automáticos:** criticidade e prazos calculados pela categoria e impacto clínico (RF04).
* **Fila e atribuição:** lista por prioridade/SLA, filtros, contadores e atribuição (inclusive automática) (RF05).
* **Histórico de status:** cada mudança registrada com autor, data e hora (só staff altera) (RF06).
* **Chat em tempo real (WebSocket):** mensagens no chamado sem recarregar a página (RF07).
* **Notificações em tempo real:** novos chamados, status, mensagens e aviso de 80% do SLA (RF08).
* **Avaliação única:** solicitante avalia o atendimento concluído (1–5 + comentário), uma vez (RF09).
* **Base de conhecimento:** publicar e buscar artigos de autoajuda (RF10).
* **Sugestão de artigos:** sugestões relacionadas ao digitar o título do chamado (RF11).
* **Dashboard do admin:** status/categoria/prioridade, cumprimento de SLA, tempos médios e nota, com filtro por período (RF12).
* **Categorias e prazos de SLA:** admin cadastra categorias e altera os prazos por prioridade (RF13).
* **Reabertura e fechamento automático:** reabrir "Resolvido" em até 48 h; fechamento automático após o prazo (RF14).

Acessibilidade e responsividade seguem o **checklist 7.1** (`docs/CHECKLIST-7.1.md`):
contraste WCAG AA, navegação por teclado com foco visível, rótulos associados,
e layout adaptado a celular e desktop.

---

## Pré-requisitos

* [Git](https://git-scm.com/)
* [Docker Desktop](https://www.docker.com/products/docker-desktop/) (ou Docker Engine + Docker Compose)
* [Node.js](https://nodejs.org/) 18+ e `npm`

---

## Como rodar o projeto localmente

### 1. Clonar o repositório
```bash
git clone https://github.com/bkauan099/help_desk.git
cd help_desk
```

### 2. Configurar as variáveis de ambiente
Os arquivos `.env` não são versionados por segurança. Crie-os a partir dos exemplos
(um na **raiz**, para o front, e um na pasta **`api/`**, para o back-end):

* **Linux / macOS / Git Bash:**
  ```bash
  cp .env.example .env
  cp api/.env.example api/.env
  ```
* **Windows (PowerShell):**
  ```powershell
  Copy-Item .env.example .env
  Copy-Item api\.env.example api\.env
  ```

### 3. Subir o back-end e o banco (Docker)
Com o **Docker Desktop** aberto, na **raiz** do projeto:
```bash
docker compose up --build
```
Aguarde o banco inicializar e a API Express confirmar que está rodando. **Mantenha o terminal aberto.**

### 4. Subir o front-end (React + Vite)
Em um **segundo terminal**, na **raiz** do projeto (o front fica na raiz, em `src/`):
```bash
npm install
npm run dev
```
Acesse o endereço exibido (por padrão, `http://localhost:5173`).

### Contas de demonstração (seed)
Senha de todas: `senha123`
| Perfil | E-mail |
|---|---|
| Solicitante | `helena.martins@hospital.br` |
| Atendente | `rafael.souza@ti.hospital.br` |
| Administrador | `admin@ti.hospital.br` |

---

## Como encerrar a execução
* Pare os servidores com **`Ctrl + C`** nos dois terminais.
* Para derrubar os containers:
  ```bash
  docker compose down
  ```

---

## As 8 telas e os RFs que atendem

| Tela | Arquivo | Rota (hash) | RFs |
|---|---|---|---|
| Login | `src/screens/Login.jsx` | `#login` | RF01 |
| Painel | `src/screens/Painel.jsx` | `#painel` | RF05 |
| Fila de chamados | `src/screens/Chamados.jsx` | `#fila` | RF05, RF06 |
| Abrir chamado | `src/screens/NovoChamado.jsx` | `#abrir` | RF03, RF04, RF11 |
| Detalhe do chamado | `src/screens/Detalhe.jsx` | `#detalhe` | RF06, RF07, RF08, RF09, RF14 |
| Base de conhecimento | `src/screens/Base.jsx` | `#base` | RF10, RF11 |
| Dashboard de indicadores | `src/screens/Relatorios.jsx` | `#relatorios` | RF12 |
| Gestão | `src/screens/Gestao.jsx` | `#gestao` | RF02, RF13 |

As notificações (RF08) ficam no sino do topo (`src/components/Notifications.jsx`), presente em todas as telas.

---

## Estrutura do projeto

```
help_desk/
├── index.html · package.json · vite.config.js · .env.example
├── docs/
│   ├── PRD2.md                 # documento de requisitos (final)
│   ├── CHECKLIST-7.1.md        # responsivo e acessível
│   └── (relatórios das sprints S1–S3)
├── api/                        # back-end (Express + PostgreSQL + WebSocket)
│   ├── .env.example
│   ├── src/
│   │   ├── app.js · server.js  # app Express e servidor (HTTP + WebSocket + job RF14)
│   │   ├── config.js           # variáveis de ambiente
│   │   ├── routes/             # auth, usuarios, categorias, chamados, kb, sla, dashboard
│   │   ├── util/               # map (DTOs), auth (JWT), etc.
│   │   └── ...
│   └── db/
│       ├── schema.sql          # 7 tabelas (inclui kb_artigos)
│       ├── seed.js             # dados de demonstração
│       ├── migrate.js          # cria o schema
│       └── migracao-sprint3.sql# adiciona kb_artigos em bancos já existentes (RF10)
└── src/                        # front-end (React + Vite)
    ├── main.jsx                # ponto de entrada
    ├── App.jsx                 # shell + navegação por hash + estado
    ├── styles.css              # estilos globais (responsivo + acessível)
    ├── data/                   # requisitos (selos de RF), usuarios, categorias
    ├── lib/                    # format (datas) e sla (prioridade/prazos/%)
    ├── components/             # Icon, TopNav, Badge, Notifications
    ├── services/               # api.js (fetch + JWT + 401) e ws.js (WebSocket)
    └── screens/                # as 8 telas
```

---

## Segurança
* Autorização conferida no servidor em **todas** as rotas (o cliente não burla regra).
* Segredos só em `.env` (fora do Git) — no repositório há apenas `.env.example`.
* Senhas armazenadas como hash **bcrypt**; token **JWT** com expiração.

## Documentação e versão
* **PRD final:** `docs/PRD2.md` · **Checklist 7.1:** `docs/CHECKLIST-7.1.md`
* **Versão final marcada com a tag `v1.0`** neste repositório.
