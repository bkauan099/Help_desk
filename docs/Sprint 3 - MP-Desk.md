# Relatório da Sprint — S3 (Notificações, Base de Conhecimento, Dashboard e Reabertura)

**UFMA · CCET · Engenharia da Computação**

**Disciplina:** Desenvolvimento de Sistemas Web (EECP0036) · Turma 24N1 · 2026.2

**Prof.:** Renan Sousa Freire

**Projeto:** MP Desk — Help Desk para Telemedicina Hospitalar

**Período:** 23/11/2026 a 29/11/2026

**Integrantes:** Bruno Kauan Rodrigues Silva, Dorivan Cunha de Morais, Eduardo dos Santos Oliveira, Herick Vinícius Pinheiro da Conceição e Juan Pablo Furtado Mondego Macedo

* **Link do repositório:** https://github.com/bkauan099/help_desk

* **Commit ou tag desta entrega:** Relatorio da Sprint - S3

## 1. PLANEJADO E FEITO

> *Nota: Na S3, a equipe desenvolveu os novos requisitos funcionais RF08 e RF14 e corrigiu/ampliou os requisitos RF09 a RF13 a partir da revisão do protótipo e do sistema full-stack. Ao final da sprint, 100% dos requisitos essenciais e importantes do PRD v2 (11/11) — além de todos os requisitos desejáveis (RF11, RF13 e RF14) — encontram-se implementados e funcionando no código entregue, superando a meta mínima de 60% exigida.*

| RF | Descrição curta | Prioridade | Responsável (nome) | Planejado | Feito? | 
| ----- | ----- | ----- | ----- | ----- | ----- | 
| RF01 | Login e controle de acesso por perfil (Solicitante, Atendente, Administrador) | essencial | Bruno Kauan Rodrigues Silva | sim | sim | 
| RF02 | Cadastro e gestão de usuários | essencial | Eduardo dos Santos Oliveira | sim | sim | 
| RF03 | Abertura de chamado com geração automática de protocolo | essencial | Bruno Kauan Rodrigues Silva | sim | sim | 
| RF04 | Prioridade e cálculo de SLA automáticos | essencial | Herick Vinícius Pinheiro da Conceição | sim | sim | 
| RF05 | Fila de atendimento e atribuição | essencial | Eduardo dos Santos Oliveira | sim | sim | 
| RF06 | Histórico e mudança de status do chamado | essencial | Herick Vinícius Pinheiro da Conceição | sim | sim | 
| RF07 | Mensagens em tempo real no chamado (WebSocket) | essencial | Herick Vinícius Pinheiro da Conceição | sim | sim | 
| RF08 | Notificações em tempo real (novos chamados, status, mensagens e SLA em 80%) *(Novo)* | importante | Bruno Kauan Rodrigues Silva | sim | sim | 
| RF09 | Avaliação do atendimento aceita uma única vez por chamado *(Corrigido)* | importante | Herick Vinícius Pinheiro da Conceição | sim | sim | 
| RF10 | Base de conhecimento: publicação de artigos por categoria e busca *(Ampliado)* | importante | Eduardo dos Santos Oliveira | sim | sim | 
| RF11 | Sugestão automática de artigos da base ao digitar título na abertura *(Novo)* | desejável | Eduardo dos Santos Oliveira | sim | sim | 
| RF12 | Dashboard de indicadores exclusivo do administrador com filtro de período e tempos médios *(Ampliado)* | importante | Juan Pablo Furtado Mondego Macedo | sim | sim | 
| RF13 | Gestão de categorias e alteração de prazos de SLA por prioridade *(Ampliado)* | desejável | Dorivan Cunha de Morais | sim | sim | 
| RF14 | Reabertura de chamado resolvido em até 48 h e fechamento automático após o prazo *(Novo)* | desejável | Herick Vinícius Pinheiro da Conceição | sim | sim | 

## 2. ROTEIRO DE TESTE (UM POR RF ENTREGUE)

| RF | Passos | Resultado esperado | Resultado obtido | 
| ----- | ----- | ----- | ----- | 
| RF01 | Na tela de Login, selecionar ou autenticar com um perfil (Solicitante, Atendente ou Administrador). | O sistema valida o acesso e exibe apenas os menus e funcionalidades permitidos ao perfil logado. | ok | 
| RF02 | Logado como Administrador, acessar **Gestão > Usuários**, preencher os dados de um novo usuário e salvar. | O novo usuário é cadastrado no banco de dados e exibido na listagem de usuários. | ok | 
| RF03 | Logado como Solicitante, acessar **+ Abrir chamado**, informar título, categoria e descrição e clicar em **Abrir chamado**. | O chamado é criado com código de protocolo único (ex.: `MPD-XXXX`) e incluído na fila de atendimento. | ok | 
| RF04 | Na abertura do chamado, selecionar categoria com impacto clínico (ex.: *Áudio/Vídeo na teleconsulta*) e marcar *Está impactando um atendimento clínico agora*. | O sistema calcula automaticamente a prioridade **Crítica** e atribui o prazo de SLA configurado (ex.: 2h). | ok | 
| RF05 | Logado como Atendente/Admin, acessar **Chamados**, aplicar filtros de status/prioridade e atribuir um chamado. | A fila exibe os chamados ordenados por prioridade/SLA e atualiza o responsável atribuído. | ok | 
| RF06 | Abrir o detalhe de um chamado e alterar seu status (ex.: de *Aberto* para *Em atendimento* ou *Resolvido*). | O status do chamado é atualizado e o evento com data/hora é registrado na linha do tempo do histórico. | ok | 
| RF07 | Com um chamado aberto em duas sessões (Solicitante e Atendente), enviar uma mensagem pelo chat da tela de detalhe. | A mensagem é persistida e entregue em tempo real na outra sessão sem recarregar a página. | ok | 
| RF08 | Criar um chamado, atualizar status, enviar mensagem ou deixar um chamado atingir 80% do SLA e clicar no ícone de sino no topo. | O painel de notificações exibe alertas em tempo real para cada evento e permite marcar todas como lidas. | ok | 
| RF09 | Em um chamado com status *Resolvido*, selecionar uma nota de avaliação (1 a 5 estrelas) e confirmar. | A avaliação é registrada uma única vez com confirmação na tela, bloqueando novas submissões no mesmo chamado. | ok | 
| RF10 | Logado como Atendente ou Admin, acessar **Base de conhecimento**, preencher categoria, título e conteúdo e clicar em **Publicar na base**; depois pesquisar por palavra-chave. | O artigo é publicado na categoria escolhida e passa a ser encontrado pela busca por palavra-chave. | ok | 
| RF11 | Na tela **Abrir chamado**, digitar no campo *Título* termos relacionados a um problema comum (ex.: *"Vídeo travando"* ou *"áudio"*). | Antes do envio, o sistema exibe automaticamente artigos relacionados da base de conhecimento para autoajuda. | ok | 
| RF12 | Acessar **Relatórios** logado como Administrador e alternar os filtros de período (*7 dias*, *30 dias*, *90 dias*, *Tudo*); depois verificar o menu logado como Atendente. | O administrador visualiza cumprimento de SLA, tempo médio de 1ª resposta, tempo médio de resolução e satisfação; o menu *Relatórios* não é exibido ao atendente. | ok | 
| RF13 | Logado como Administrador, acessar **Gestão > Prazos de SLA**, alterar as horas de uma prioridade (ex.: *Crítica* para 2h) e clicar em **Salvar**. | O novo prazo de SLA é salvo e aplicado automaticamente aos próximos chamados abertos naquela prioridade. | ok | 
| RF14 | Como Solicitante, acessar um chamado *Resolvido* dentro de 48h e clicar em **Reabrir chamado**; validar também um chamado resolvido há mais de 48h. | Dentro de 48h o botão **Reabrir chamado** reabre o ticket; após 48h sem reabertura, o sistema fecha o chamado automaticamente. | ok | 

## 3. O QUE A EQUIPE APRENDEU

Na S3, evoluímos o MP Desk com foco em proatividade operacional, governança de SLA e autoatendimento clínico. Os principais aprendizados técnicos da equipe envolveram:

* **Notificações reativas e monitoramento periódico (RF08):** implementação de alertas em tempo real no front-end e rotina periódica no back-end para detectar chamados que atingiram 80% do tempo de SLA antes do vencimento.

* **Regras de ciclo de vida e temporização (RF09 e RF14):** controle de idempotência na avaliação única do atendimento e implementação da janela de reabertura de 48 horas com fechamento automático posterior.

* **Autoatendimento integrado e parametrização administrativa (RF10, RF11, RF12 e RF13):** busca reativa de artigos da base de conhecimento durante a digitação do título do chamado, isolamento de métricas gerenciais (tempo médio de 1ª resposta e de resolução) exclusivamente para o perfil Administrador, e configuração dinâmica de prazos de SLA sem impacto retroativo em chamados já abertos.

* **Integração colaborativa em equipe:** sincronização sequencial de commits por requisito funcional no GitHub, mantendo o histórico limpo e evitando conflitos de merge.

## 4. USO DE IA

**Ferramentas utilizadas:** Gemini / ChatGPT / Claude

**O que foi pedido:** Utilizamos as ferramentas de IA como apoio no desenvolvimento das novas funcionalidades e correções da Sprint 3 — incluindo a lógica de verificação periódica de 80% do SLA e disparo de notificações em tempo real (RF08), a regra de avaliação única (RF09), a busca e sugestão dinâmica de artigos da base de conhecimento durante a abertura de chamados (RF10 e RF11), o cálculo dos tempos médios de 1ª resposta e resolução com filtros de período no dashboard administrativo (RF12), a parametrização dos prazos de SLA por prioridade (RF13) e o fluxo de reabertura em até 48h com fechamento automático (RF14). Também utilizamos a IA para revisar a integração entre front-end e back-end, organizar o fluxo de versionamento no Git e estruturar a documentação e o roteiro de testes desta entrega.

## 5. PRÓXIMOS PASSOS

* Concluir os ajustes de acessibilidade e usabilidade previstos na seção 7.1 do projeto.