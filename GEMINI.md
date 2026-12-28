# Contexto do Estudante e Diretrizes para Agentes de IA (`GEMINI.md`)

> **Última atualização:** 28 de Dezembro de 2026  
> **Repositório:** `To-do-List` — Projeto **To Do Focus** (`https://github.com/AlexandreHSSantos/To-do-List`)  
> **Autor:** Alexandre Henrique Souza Santos (Alex) — 18 anos, Trindade/Goiânia (GO)

Este arquivo fornece contexto persistente para o **Antigravity / Gemini** entre as **duas máquinas de trabalho do Alex (PC e notebook, sincronizadas via Git)** sobre quem ele é, as decisões fechadas do Plano de Negócios (MVP 1.0), o cronograma recalculado, o backlog de execução (`A1` a `P2`) e as regras de condução didática.

---

## 1. Perfil do Estudante e Contexto Real

* **Formação principal:** Graduando no **2º período de Ciência da Computação** (noturno) na **UniALFA** (Goiânia - GO), iniciado em 2026/1. Atualmente de férias acadêmicas, concilia trabalho de meio período (~R$ 1.000/mês) e estudos práticos diários.
* **Background técnico real (calibragem obrigatória para mentoria):**
  * **BioHub-LAB (UniALFA — entregue em Dez/2026):** atuou como Gerente de Execução e Dev Front-end responsável pelas páginas públicas (**Home**, **Notícias** e **Encontros**). Domina a base de HTML5 semântico e CSS3 puro.
  * **Terreno novo em aprendizado ativo:** ainda não construiu na prática camadas de **back-end (Flask)**, **banco de dados relacional (SQLite / PostgreSQL no Supabase + RLS)**, **autenticação JWT**, **webhooks de pagamento** e possui nível iniciante em **JavaScript assíncrono (`fetch`/`async-await`)**.
  * **Objetivo duplo do projeto:** gerar um SaaS lucrativo (**meta líquida de R$ 1.500 a R$ 3.000/mês**) **e** consolidar domínio prático Full-Stack sem "código no escuro".
* **Ecossistema sincronizado:**
  * **Gemini + NotebookLM (via Google Drive 5 TB):** estratégia, produto, PRD e decisões de negócio.
  * **Antigravity + GitHub (PC ↔ Notebook):** implementação guiada passo a passo e atualização contínua deste `GEMINI.md` e do `CONTEXTO_PROJETO.md`.

---

## 2. Decisões Fechadas do Plano de Negócios (MVP 1.0)

1. **Nicho e Proposta de Valor Única:**
   * **Público-alvo:** estudantes com tempo escasso (universitários que trabalham e estudam, vestibulandos e concurseiros).
   * **Diferencial (3 pilares integrados):** (1) planejamento realista por tarefa com tempo estimado e prazo opcional; (2) escolha do método de foco ideal por tarefa (**Pomodoro 25/5**, **Bloco Longo 50/10** ou **Cronômetro Livre / Regressivo**); (3) **Histórico conectado** (comparando *tempo estimado vs. realizado*, sem apagar o esforço ao concluir).
   * **Diretriz de UX — Atrito Zero por Padrão:** digitar o título da tarefa e apertar *Enter* cria a tarefa imediatamente com o método padrão (1 clique); botões rápidos opcionais abaixo ajustam prazo, tempo e tag.
2. **Plataforma Inicial:** **Web App / PWA** (funciona no PC e instala na tela inicial do celular), usando **HTML5, CSS3, Vanilla JS, Python Flask e Supabase (PostgreSQL/Auth)** na Vercel — mantendo custo inicial próximo de zero e evitando anuidade/comissões de lojas antes da validação.
3. **Matriz Plano Gratuito (Free) vs. Plano Pro (Assinatura):**
   * **Armazenamento:** Free = local no navegador (`localStorage`, custo zero de banco para usuários gratuitos) | Pro = nuvem (`Supabase`, sincronização automática PC ↔ celular).
   * **Tags / Matérias:** Free = até 3 tags | Pro = ilimitadas.
   * **Métodos de Foco:** Free = 2 presets fixos (`Pomodoro 25/5` e `Livre`) | Pro = todos os presets (`50/10`, contagem regressiva) + tempos personalizados.
   * **Histórico:** Free = últimos 7 dias + resumo semanal | Pro = histórico completo ilimitado + comparativo *estimado vs. real* + visão mensal.
   * **Temas e Sons:** Free = tema padrão verde-eucalipto + modo escuro básico | Pro = todos os 12 temas do protótipo + sons extras (Web Audio API).
   * **Regra de Segurança:** toda trava Free vs. Pro deve ser validada no **servidor Flask**, nunca apenas no front-end.
4. **Precificação Planejada:**
   * **Brasil (Pix/Cartão):** Mensal R$ 12,90 a R$ 14,90 | Anual (oferta principal) R$ 89,90 a R$ 99,90 | Oferta de Fundador (primeiros 30–50 assinantes): R$ 59,90/ano ou R$ 9,90/mês.
   * **Internacional (Fase 2):** US$ 4,90 / € 4,90 mensal ou US$ 29 / € 29 anual.
5. **Fora do MVP 1.0 (V2+):** Apple App Store nativa, grupos/rankings sociais, gamificação complexa, integrações externas (Notion/Calendar) e IA geradora de cronogramas.

---

## 3. Arquitetura de Branches e Estado Atual do Repositório (`To-do-List`)

* **`Etapa-C` (*branch de desenvolvimento atual — Atividade C em andamento*):**
  * `To-do-List_Site/index.html`: **B1** (formulário `#form-tarefa` com atrito zero + chips), **B2** (seletor `.seletor-metodo` com os 4 métodos `data-metodo`) e **B3** (aba `#aba-conta` completa com Login/Cadastro, Preferências e comparativo Free vs. Pro).
  * `To-do-List_Site/CSS/Styles.css`: paleta verde-eucalipto, Flexbox, Grid responsivo (`#aba-principal`, `.grade-conta`, `.grade-planos`), barra fixa, chips `.chip-opcao`, seletor `.seletor-metodo`, cartões da aba Conta e responsividade `< 768px`.
  * `To-do-List_Site/Scripts.js`: em branco — iniciando **C1** (mão na massa pelo Alex).
* **`main` (`01a5e64`):** estável com o merge da `Etapa-B` (PR #2 — Atividades `A` e `B` concluídas).
* **`fase-1-html-css` (`de69ba9`):** branch da Fase 1 já mergeada na `main`.
* **`CSS-e-Javascript-pré-montado` (`4f73af9`):** protótipo completo mantido apenas como referência visual/funcional (12 temas, Web Audio API, Toast).

### Contrato JSON Evoluído para o MVP 1.0
```json
{
  "id": "uuid-ou-int",
  "titulo": "Revisar Cálculo",
  "tempo_minutos": 25,
  "tempo_real_minutos": 0,
  "ciclos": 2,
  "metodo_foco": "pomodoro_25",
  "prazo": "2026-12-20",
  "tag": "Cálculo",
  "concluida": false,
  "criado_em": "2026-12-14T15:00:00.000Z"
}
```

---

## 4. Cronograma Recalculado (PERT/CPM) e Quadro Kanban (45 Cartões)

* **Caminho Crítico (folga zero):** `A(4d) → B(6d) → C(8d) → D(7d) → E(7d) → F(9d) → H(12d) → I(10d) → J(11d) → M(8d) → O(6d) → P(5d)` = **93 dias úteis**.
* **Frentes com folga lógica:** `G` (8d, folga 4d — *executar logo após `F` pela ordem didática*), `L` (6d, folga 27d), `K` (5d, folga 37d), `N` (5d, folga 45d). **Esforço solo total:** **117 dias úteis**.
* **Fluxo Kanban (4 Colunas):** `1. A Fazer` → `2. Em Andamento` (máx. 1–2 cartões) → `3. Em Revisão / Testes` → `4. Concluído (main)`.

### Fase 1 — Até o Marco 1 (`M1`: Versão Free Local Funcional — 32d críticos)
* **Atividade A — Fechar Fase 1 e Contrato de Dados (`Crítico` | 4d):**
  * [x] **A1:** Corrigir `font-weight: 600px` → `600` na linha 101 de `To-do-List_Site/CSS/Styles.css` (e ajustes finais de favicon e contraste).
  * [x] **A2:** Atualizar `GEMINI.md`, dar commit e fazer merge de `fase-1-html-css` na `main` + `git push`.
  * [x] **A3:** Consolidar o contrato JSON do MVP no `CONTEXTO_PROJETO.md` e `GEMINI.md`.
* **Atividade B — HTML e CSS dos Diferenciais do MVP (`Crítico` | 6d):**
  * [x] **B1:** Formulário com atrito zero (título + Enter cria na hora; botões rápidos opcionais de prazo, tempo e tag logo abaixo) — *concluído na branch `Etapa-B` (`404dc6f`)*.
  * [x] **B2:** Seletor visual de método no cartão do timer (`Pomodoro 25/5`, `Bloco 50/10`, `Livre`, `Regressivo`).
  * [x] **B3:** Blocos/modais visuais de Login/Cadastro e comparativo Free vs. Pro na aba Conta (responsivo `< 768px`).
* **Atividade C — JavaScript Parte 1: SPA e CRUD Local (`Crítico` | 8d):**
  * [ ] **C1:** Navegação SPA entre as 3 abas via `data-aba` e `addEventListener`. *(Em andamento)*
  * [ ] **C2:** CRUD básico de tarefas em memória (`preventDefault()`, renderizar `<li>`, concluir e excluir).
  * [ ] **C3:** Conectar prazo opcional, tempo estimado e trava de até 3 tags/matérias no modo Free.
  * [ ] **C4:** Persistência automática de tarefas e tags no `localStorage`.
* **Atividade D — JavaScript Parte 2: Motor Multi-Método (`Crítico` | 7d):**
  * [ ] **D1:** Vincular tarefa selecionada ao `#visor-timer` e controles Iniciar, Pausar e Zerar (`setInterval`/`clearInterval`).
  * [ ] **D2:** Lógica dos métodos `25/5`, `50/10` e `Livre / Regressivo` registrando tempo real decorrido.
  * [ ] **D3:** Alarme sintetizado com Web Audio API e notificações Toast discretas.
* **Atividade E — JavaScript Parte 3: Histórico, Temas e Conta (`Crítico` | 7d):**
  * [ ] **E1:** Gravar sessões concluídas no Histórico com comparativo *estimado vs. real* e barra de meta diária.
  * [ ] **E2:** Filtrar histórico gratuito nos últimos 7 dias + limpeza em 2 cliques.
  * [ ] **E3:** Salvar configurações de Conta (nome, meta, som) e alternância tema padrão vs. escuro básico.

### Fase 2 — Até o Marco 2 (`M2`: SaaS Completo em Homologação — +42d críticos)
* **Atividade F — Back-end Base em Python Flask (`Crítico` | 9d):**
  * [ ] **F1:** Criar `.gitignore` seguro, pasta `backend/`, `.venv` e rota teste `GET /api/status`.
  * [ ] **F2:** API REST `/api/tarefas` (`GET`, `POST`, `PATCH`, `DELETE`) em memória com `flask-cors`.
  * [ ] **F3:** API REST `/api/sessoes` e validação de entrada com status HTTP adequados (`400`, `404`).
* **Atividade G — Integração Front-end ↔ Back-end (`Folga 4d` | 8d — *fazer logo após `F`*):**
  * [ ] **G1:** Camada de dados com `fetch()` e `async/await` inspecionada na aba *Network*.
  * [ ] **G2:** Chaveamento limpo entre modo Free (`localStorage`) e modo Pro (API Flask).
  * [ ] **G3:** Estados de carregamento e tratamento amigável de falhas de rede via Toast.
* **Atividade H — Banco de Dados Real: SQLite → Supabase (`Crítico` | 12d):**
  * [ ] **H1:** Laboratório SQLite local com queries parametrizadas (proteção contra SQL Injection).
  * [ ] **H2:** Modelagem PostgreSQL no Supabase (`perfis`, `assinaturas`, `tarefas`, `sessoes_foco`, `tags`).
  * [ ] **H3:** Ativar Row Level Security (RLS) e configurar chaves no `.env` fora do Git.
  * [ ] **H4:** Migrar rotas `/api/tarefas` e `/api/sessoes` do Flask para o Supabase.
* **Atividade I — Autenticação e Travas Free vs. Pro (`Crítico` | 10d):**
  * [ ] **I1:** Cadastro/login (Supabase Auth) no front-end e envio de token JWT via `Authorization`.
  * [ ] **I2:** Validação do JWT no Flask e isolamento estrito de consultas por `user_id`.
  * [ ] **I3:** Travas Free vs. Pro validadas no servidor Flask (tags > 3, histórico > 7d, presets e temas retornando `403` sem assinatura).
* **Atividade J — Gateway de Pagamento e Webhook (`Crítico` | 11d):**
  * [ ] **J1:** Checkout Mensal e Anual (Pix/Cartão) em sandbox + rota geradora no Flask.
  * [ ] **J2:** Endpoint de Webhook validando assinatura e atualizando `assinaturas` no Supabase.
  * [ ] **J3:** Reflexo imediato do status Pro na aba Conta e desbloqueio dos 12 temas/recursos.
* **Atividade K — PWA e LGPD (`Folga 37d` | 5d):**
  * [ ] **K1:** Configurar `manifest.json` e ícones para instalação mobile/desktop.
  * [ ] **K2:** Criar páginas simples de Termos de Uso e Política de Privacidade (LGPD).
* **Atividade L — Deploy Contínuo na Vercel (`Folga 27d` | 6d):**
  * [ ] **L1:** Configurar deploy automático na Vercel (Front-end + Flask serverless) com previews por branch.
  * [ ] **L2:** Configurar variáveis de ambiente em produção, CORS restrito e domínio.

### Fase 3 — Até o Marco 3 (`M3`) e Lançamento Comercial (+19d críticos)
* **Atividade M — Testes Ponta a Ponta e Segurança (`Crítico` | 8d):**
  * [ ] **M1:** Testes completos de jornada no PC e celular.
  * [ ] **M2:** Auditoria de segurança (tentar burlar travas Pro via DevTools, testar RLS e revisar histórico Git).
  * [ ] **M3:** Teste real de pagamento/cancelamento e correção de todos os bugs.
* **Atividade N — Landing Page e Captação Orgânica (`Folga 45d` | 5d):**
  * [ ] **N1:** Criar Landing Page enxuta apresentando os 3 pilares do app.
  * [ ] **N2:** Iniciar divulgação orgânica (*Build in Public*) para captar beta testers.
* **Atividade O — Beta Fechado (`Crítico` | 6d):**
  * [ ] **O1:** Rodar beta fechado com 30 estudantes por 3+ dias seguidos.
  * [ ] **O2:** Aplicar ajustes cirúrgicos de usabilidade pós-beta na `main`.
* **Atividade P — Lançamento Comercial (`Crítico` | 5d):**
  * [ ] **P1:** Liberar Oferta de Fundador (30–50 vagas promocionais).
  * [ ] **P2:** Acompanhar suporte e retenção até conquistar os 10 primeiros assinantes pagantes.

---

## 5. Diretrizes Pedagógicas e Protocolo de Sincronização

1. **Mentoria calibrada por assunto (sem burocratizar nem virar "caixa preta"):**
   * **HTML e CSS (interface/visual):** entregar a estrutura e o CSS limpos em ritmo ágil, **sem explicações linha por linha de sintaxe**, destacando apenas os **conceitos estruturais fundamentais** em jogo (Box Model, Flexbox, Grid, responsividade, semântica, cascata/especificidade) e como o HTML vai conversar com o JS depois.
   * **Terreno novo (JavaScript, Flask, SQL/Supabase, JWT, Webhooks):** ensino tranquilo e mão na massa — fazer pontes explícitas com **Python** (listas/arrays, dicts/objetos, `def`/funções, loops), explicar os blocos antes, deixar o **Alex escrever no arquivo** e depois revisar/testar no Console (F12). Sem "código no escuro".
2. **Segurança inegociável:** Garanta `.gitignore` antes de qualquer `.env` e nunca versione chaves secretas (`SUPABASE_SERVICE_ROLE_KEY`, tokens de gateway).
3. **Atualização contínua (PC ↔ Notebook):** Ao concluir qualquer cartão (`A1` a `P2`), marque `[x]`, atualize o ponto de parada neste `GEMINI.md` e suba via Git para manter a memória sincronizada entre o computador de mesa, o notebook e o NotebookLM.
