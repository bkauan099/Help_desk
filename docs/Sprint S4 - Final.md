# UFMA · CCET · ENGENHARIA DA COMPUTAÇÃO
## Relatório da Sprint Final — Usabilidade, Acessibilidade, Responsividade e Resiliência
**MP Desk — Help Desk para Telemedicina Hospitalar**

* **Disciplina:** Desenvolvimento de Sistemas Web (EECP0036) · Turma 24N1 · 2026.2
* **Período:** 30/11/2026 a 07/12/2026
* **Repositório:** https://github.com/bkauan099/help_desk (Tag `v1.0`)
* **Prof.:** Renan Sousa Freire
* **Entrega:** Relatório da Sprint Final (Entrega Consolidada)
* **Integrantes:** Bruno Kauan Rodrigues Silva, Dorivan Cunha de Morais, Eduardo dos Santos Oliveira, Herick Vinícius Pinheiro da Conceição e Juan Pablo Furtado Mondego Macedo

---

## 1. PLANEJADO E FEITO

**Resumo da entrega:** Na **Sprint Final**, a equipe concluiu os ajustes previstos no `CHECKLIST-7.1.md` e nos próximos passos da S3, elevando a qualidade de interface, acessibilidade, responsividade e tolerância a falhas de comunicação do sistema full-stack (React + Vite no front-end; Express + PostgreSQL + WebSocket no back-end). Ao final desta etapa, **100% dos 14 Requisitos Funcionais (6 Essenciais, 5 Importantes e 3 Desejáveis)** e os **9 Requisitos Não Funcionais** encontram-se implementados, validados e marcados na versão **`v1.0`** do repositório.

### Entregas Técnicas da Sprint Final

| Item / Melhoria | Descrição | Responsável | Planejado | Feito? |
| :--- | :--- | :--- | :---: | :---: |
| **Acessibilidade WCAG 2.1 AA (Contraste e Foco)** | Recalibragem dos tokens de cor (`:root`) para contraste mínimo $\ge 4,5:1$, indicadores de foco visível (`:focus-visible`) e ajustes de layout responsivo em tabelas (`.tablewrap`). | Herick Vinícius Pinheiro da Conceição | sim | sim |
| **Feedbacks de Loading, Confirmação e Grid Responsivo** | Inclusão de indicadores visuais de carregamento (*loading*), diálogos de confirmação em ações críticas e adaptação de grids para telas menores. | Dorivan Cunha de Morais | sim | sim |
| **Associação de Labels e Loading na Reabertura** | Associação semântica (`label` / `htmlFor` / `id`) nos campos de formulário e estado de *loading* durante a reabertura de chamados (RF14). | Juan Pablo Furtado Mondego Macedo | sim | sim |
| **Tratamento de Falhas e Retry na Carga Inicial** | Tratamento de erros de rede/API no carregamento inicial das telas com exibição de mensagem amigável e botão de nova tentativa (*retry*). | Eduardo dos Santos Oliveira | sim | sim |
| **Consolidação Full-Stack e Release v1.0** | Integração final do back-end (Express + PostgreSQL + WebSocket), revisão dos fluxos ponta a ponta e fechamento da versão `v1.0` no GitHub. | Bruno Kauan Rodrigues Silva | sim | sim |
| **Documentação Final (PRD v3.0 e Relatório Final)** | Atualização do PRD Final (*As-Built* v3.0), verificação de conformidade com o código entregue e consolidação do relatório final. | Herick Vinícius Pinheiro da Conceição | sim | sim |

### Status Consolidado dos Requisitos Funcionais (RF01 a RF14)

* **Essenciais (6/6 — 100%):** RF01 (Login e RBAC), RF03 (Abertura com protocolo e anexos), RF04 (Prioridade e SLA automáticos), RF05 (Fila e atribuição), RF06 (Histórico e status) e RF07 (Mensagens em tempo real) — **Todos funcionando**.
* **Importantes (5/5 — 100%):** RF02 (Gestão de usuários), RF08 (Notificações em tempo real e alerta de 80% do SLA), RF09 (Avaliação única), RF10 (Base de conhecimento) e RF12 (Dashboard administrativo) — **Todos funcionando**.
* **Desejáveis (3/3 — 100%):** RF11 (Sugestão de artigos na abertura), RF13 (Categorias e prazos de SLA) e RF14 (Reabertura em 48h e fechamento automático) — **Todos funcionando**.

---

## 2. ROTEIRO DE TESTE (VALIDAÇÃO DA SPRINT FINAL)

| Item Validado | Passos | Resultado esperado | Obtido |
| :--- | :--- | :--- | :---: |
| **Contraste e Acessibilidade (WCAG 2.1 AA)** | Executar auditoria do Google Lighthouse (Accessibility) nas telas principais e verificar os tokens de cor em `src/styles.css`. | Contraste mínimo de $\ge 4,5:1$ nos textos e ausência de alertas críticos de acessibilidade (`CHECKLIST-7.1.md`). | ok |
| **Navegação por Teclado e Labels** | Navegar pelos menus e formulários (Login, Novo Chamado, Base, Gestão) utilizando apenas a tecla `Tab` e clicar nos rótulos (`labels`) dos campos. | O contorno de foco (`:focus-visible`) aparece claramente em todos os elementos interativos e clicar no `label` foca o respectivo `input`. | ok |
| **Responsividade Mobile (360 px / 768 px)** | Ativar o modo de dispositivo móvel no DevTools (`360 px` e `768 px`) e percorrer Painel, Fila de Chamados, Detalhe e Gestão. | Grids se reorganizam em coluna única sem sobreposição de texto e tabelas possuem rolagem horizontal isolada (`.tablewrap`). | ok |
| **Estados de Loading e Confirmação** | Executar ações assíncronas (abrir chamado, reabrir chamado resolvido em até 48h, salvar prazos de SLA ou desativar usuário). | O sistema exibe indicador de carregamento (*loading*) durante a requisição e solicita confirmação antes de ações destrutivas/críticas. | ok |
| **Tratamento de Erro e Retry no Fetch** | Simular queda da API ou modo *Offline* no DevTools e recarregar a aplicação; em seguida, restabelecer a conexão e clicar em *Tentar novamente*. | Exibe mensagem clara de falha na carga inicial sem tela em branco; ao acionar o *retry*, os dados são carregados normalmente. | ok |
| **Fluxo Ponta a Ponta (RF01–RF14)** | Executar o ciclo completo: Login -> Abrir chamado com anexo e sugestão de artigo -> Atender no chat em tempo real -> Resolver -> Reabrir -> Fechar -> Avaliar -> Conferir Dashboard. | Todos os 14 requisitos operam integrados ao banco PostgreSQL e WebSocket sem erros no console. | ok |

---

## 3. O QUE A EQUIPE APRENDEU

Na Sprint Final, consolidamos a transição de um sistema funcional para uma aplicação web resiliente, acessível e pronta para uso real. Os principais aprendizados técnicos da equipe envolveram:

* **Acessibilidade como requisito de engenharia (WCAG 2.1 AA):** Compreendemos na prática como ajustar variáveis CSS (`:root`) para garantir razão de contraste $\ge 4,5:1$, estruturar navegação por teclado com `:focus-visible` e associar corretamente `labels` a campos de entrada.
* **Resiliência na comunicação assíncrona (`fetch`):** Aprendemos a tratar explicitamente os três estados de toda requisição de rede (*loading*, *sucesso* e *erro com opção de retry*), evitando telas vazias ou travamentos silenciosos quando o servidor está indisponível.
* **Responsividade orientada a dados:** Aplicamos CSS Grid fluido (`minmax(0, 1fr)`) e contêineres com rolagem isolada (`.tablewrap`) para preservar a legibilidade de tabelas densas (como a fila de chamados e prazos de SLA) em telas de 360 px.
* **Consolidação de release e rastreabilidade documental:** Alinhamos o código-fonte, a tag de entrega `v1.0` no GitHub, o PRD Final (`v3.0`) e os checklists de validação para garantir total conformidade entre o que foi especificado e o que foi entregue.

---

## 4. USO DE IA

* **Ferramentas utilizadas:** Google Gemini / ChatGPT / Claude
* **O que foi pedido:** Utilizamos as ferramentas de IA como apoio técnico na auditoria de contraste das variáveis CSS para atender ao padrão WCAG 2.1 AA (`CHECKLIST-7.1.md`), na refatoração de regras de CSS Grid e Media Queries para responsividade mobile, na estruturação de componentes de feedback visual (*loading*, diálogos de confirmação e tratamento de falha de rede com *retry*) e na revisão de conformidade entre o código final do repositório e a documentação técnica (`PRD_Final.md` e relatório da Sprint Final). Todas as alterações sugeridas foram testadas manualmente no navegador, validadas via Google Lighthouse e revisadas antes dos *commits* finais.

---

## 5. EVOLUÇÕES FUTURAS (PÓS-ENTREGA FINAL)

Com a conclusão da Sprint Final e a entrega da versão `v1.0` contendo 100% dos requisitos planejados, eventuais evoluções futuras do **MP Desk** incluem:

* **Integração externa:** Conexão via API com sistemas de Prontuário Eletrônico do Paciente (PEP) e plataformas terceiras de telemedicina para abertura automatizada de incidentes.
* **Suíte de testes automatizados:** Implementação de testes unitários e ponta a ponta (E2E) para regressão contínua das regras de SLA e fluxos críticos.