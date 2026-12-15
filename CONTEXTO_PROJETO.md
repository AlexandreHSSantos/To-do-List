# 📋 Dossiê de Contexto Completo — Projeto **To Do Focus**

> **Data de consolidação:** 14 de Dezembro de 2026  
> **Fundador / Desenvolvedor:** Alexandre Henrique Souza Santos (Alex)  
> **Repositório GitHub:** `https://github.com/AlexandreHSSantos/To-do-List`  
> **Finalidade deste documento:** Servir como **fonte única de contexto** para planejamento estratégico, de produto e de negócios no **Gemini + NotebookLM** (sincronizado via **Google Drive**) e para a execução técnica guiada no **Antigravity** (sincronizado via **GitHub** entre PC e notebook).

---

## 1. Quem é o Fundador e Qual é o Contexto Real

* **Perfil:** Alexandre Henrique Souza Santos (Alex), 18 anos, Trindade/Goiânia (GO).
* **Formação:** Graduando no **2º período de Ciência da Computação** (noturno) na **UniALFA** (iniciado em 2026/1).
* **Rotina e realidade financeira atual:**
  * Concilia faculdade presencial noturna, trabalho de meio período e estudos práticos diários.
  * **Renda atual:** ~R$ 1.000,00/mês.
  * **Orçamento inicial de investimento:** muito enxuto — o projeto precisa nascer com **custo fixo próximo de zero** (usando *free tiers* sólidos) e validar demanda real antes de assumir custos recorrentes pesados.
* **Experiência prática recente relevante:**
  * **BioHub-LAB (UniALFA — entregue em Dez/2026):** atuou como Gerente de Execução e Dev Front-end em equipe de 8 alunos construindo um portal real com HTML5 semântico, WAI-ARIA, CSS3 puro, Vanilla JS, API em **Python Flask** (Vercel), **Firebase Authentication (JWT)** e **Supabase (PostgreSQL + Storage)**.
  * **Curso Autônomo de ADS (`ADS-Autonomo`):** trilha complementar de base em C, Matemática Discreta, Arquitetura de Computadores, Java e Sistemas de Informação (atualmente em pausa estratégica enquanto o foco está no To Do Focus).
* **Nível técnico atual (base real para planejar o roadmap sem ilusões):**
  * **Python:** base sólida (lógica, funções, listas, dicionários, JSON); começando a construir APIs com Flask do zero.
  * **HTML5:** intermediário inicial (semântica, formulários, atributos `data-*`, acessibilidade básica).
  * **CSS3 puro:** básico consolidado (Box Model, `:root`, Flexbox, CSS Grid, `position: fixed`, `@media`).
  * **JavaScript (Vanilla):** iniciante — próximo foco técnico imediato (DOM, eventos, `fetch`/`async`).
  * **Back-end e Banco de Dados:** conhece a arquitetura em 3 camadas (Front-end ↔ API REST/JSON ↔ Banco), CRUD e verbos HTTP na teoria/visão geral; pronto para aprender implementação prática com Flask + SQL/PostgreSQL.
  * **Git & GitHub:** uso ativo de branches, commits e sincronização entre duas máquinas (PC e notebook).
* **Filosofia de trabalho:** *aprendizado ativo sem "código no escuro"* — além do retorno financeiro, o projeto precisa gerar domínio técnico real de engenharia Full-Stack, produto e negócio.

---

## 2. Nova Visão Estratégica e Objetivo de Negócio (Pivô de 14/12/2026)

O **To Do Focus** deixa de ser apenas um exercício isolado de portfólio e passa a ter um **objetivo duplo**:
1. **Produto comercial próprio (SaaS — Web + Mobile)** com modelo de **assinatura recorrente** e expansão de funcionalidades.
2. **Laboratório real de formação técnica e empreendedora** (aprender Front-end, Back-end, Banco de Dados, Mobile, Pagamentos, Produto e Aquisição de Usuários construindo um negócio de verdade).

### Meta Financeira e Matemática Base (Unit Economics)
* **Renda atual do fundador:** R$ 1.000/mês.
* **Meta de lucro líquido mensal do app:** **R$ 1.500 a R$ 3.000/mês** (margem líquida, já descontando taxas de pagamento, impostos/MEI e custos de infraestrutura).
* **Referência rápida de escala necessária** *(estimando ~15% a 20% de margem absorvida por taxas de gateway/loja, impostos e infra inicial)*:

| Preço da Assinatura Mensal | Receita Bruta p/ ~R$ 1.500–3.000 líquidos | Assinantes Pagantes Necessários |
| :--- | :--- | :--- |
| **R$ 14,90 / mês** | ~R$ 1.850 a R$ 3.700 | **~125 a 250 assinantes ativos** |
| **R$ 19,90 / mês** | ~R$ 1.850 a R$ 3.700 | **~95 a 185 assinantes ativos** |
| **R$ 29,90 / mês** | ~R$ 1.850 a R$ 3.700 | **~65 a 125 assinantes ativos** |

> **Ponto crítico para o planejamento no NotebookLM/Gemini:**  
> O mercado genérico de "lista de tarefas + Pomodoro" já tem gigantes gratuitos ou baratos (*Pomofocus*, *TickTick*, *Todoist*, *Forest*, *Striving*). Para atingir 100–250 assinantes pagantes com baixo orçamento de marketing, será fundamental definir **um nicho claro** (ex.: vestibulandos/concurseiros, universitários que trabalham e estudam, pessoas com TDAH, devs/estudantes de TI) e **funcionalidades diferenciais** que justifiquem a assinatura mensal/anual.

---

## 3. Histórico Completo e Estado Atual do Repositório (`To-do-List`)

### 3.1 Linha do Tempo da Evolução
1. **Fase 0 — Origem em Terminal (`To-do-List_py/Projeto To do List_py.py`):**
   * Primeiro protótipo em Python CLI (138 linhas): menu interativo de 5 opções, cadastro e conclusão de tarefas, cronômetro em tempo real no terminal (`time.sleep` + `KeyboardInterrupt`) e esboço de persistência em `tarefas.json`.
   * Mantido no repositório como registro histórico da concepção.
2. **Fase 1 — Protótipo UI/UX Completo (Branch `CSS-e-Javascript-pré-montado`):**
   * Versão pré-montada de referência (327 linhas de HTML, 1.252 linhas de CSS e 1.260 linhas de JS) funcionando 100% no navegador com `localStorage`.
   * **Funcionalidades já prototipadas nessa referência:**
     * Estrutura **SPA (Single Page Application)** com 3 abas (*Principal*, *Histórico* e *Conta*) e barra de navegação inferior fixa.
     * **Cronômetro Pomodoro** sincronizado com a tarefa selecionada (25 min padrão, barra de progresso, avanço automático de ciclos, botões Iniciar/Pausar/Zerar/Concluir Ciclo).
     * **Gerenciamento de Tarefas (CRUD):** título, tempo por ciclo em minutos, quantidade de ciclos, conclusão e exclusão — com camada de dados isolada em 4 funções assíncronas (`listarTarefas`, `criarTarefa`, `atualizarTarefa`, `excluirTarefa`) já preparadas para consumir uma API REST (`http://127.0.0.1:5000/api/tarefas`).
     * **Aba Histórico:** cartões de resumo (Minutos Focados, Ciclos Concluídos, Tarefas Concluídas, Meta Diária em % + barra), resumo semanal visual, histórico de sessões finalizadas e limpeza em 2 cliques.
     * **Aba Conta e Configurações:** nome do usuário, meta diária de foco (em minutos), interruptor de som do alarme e botão de testar som (sintetizado via **Web Audio API**, sem depender de arquivos `.mp3`).
     * **Personalização Visual:** modal flutuante com **12 temas de cores** (7 claros/pastéis e 5 escuros suaves) + notificações **Toast** (sem `alert()`).
3. **Fase 2 — Reconstrução Manual para Domínio Técnico (Branch `fase-1-html-css` — estado atual):**
   * Para realmente dominar a base de front-end e back-end, o Alex iniciou a construção manual a partir da `main` em um plano de **5 fases (Fatias Verticais)**.
   * **Concluído até hoje (14/12/2026) na branch `fase-1-html-css`:**
     * `To-do-List_Site/index.html` (110 linhas): estrutura limpa e corrigida com cabeçalho, 3 abas (`#aba-principal`, `#aba-historico`, `#aba-conta`), cartão do timer (`#visor-timer`, botões `btn-iniciar`, `btn-pausar`, `btn-zerar`), cartão de tarefas (`<form id="form-tarefa">` com `input-tarefa` obrigatório e `<ul id="lista-tarefas">`), blocos de histórico em `kebab-case`, barra inferior com atributos `data-aba` e `<script src="Scripts.js" defer>`.
     * `To-do-List_Site/CSS/Styles.css` (146 linhas): Reset + `box-sizing: border-box`, variáveis `:root` já personalizadas com nova paleta verde-eucalipto (`--cor-fundo: #4f665e`, `--cor-cartao: #d8d9e0`, `--cor-destaque: #263f39`, `--cor-texto: #152420`, commit `d867f7a`), controle de abas (`.aba` / `.aba.ativa`), cartões com sombra, Flexbox no cabeçalho/timer/formulário/nav, CSS Grid (`1.6fr 1fr`) na aba principal, barra inferior fixa (`position: fixed`) e responsividade mobile (`@media (max-width: 768px)`). *(Pendente apenas 1 micro-ajuste na linha 101: `font-weight: 600px` → `600`.)*
     * `To-do-List_Site/Scripts.js`: ainda vazio (pronto para a Fase 2 — JavaScript).
     * **Back-end (`backend/`):** ainda não iniciado em código (apenas a teoria da Aula 0 concluída: 3 camadas, HTTP/JSON, CRUD).

### 3.2 Mapa de Branches no GitHub
| Branch | Commit Atual | Papel no Repositório |
| :--- | :--- | :--- |
| **`fase-1-html-css`** *(ativa)* | `d867f7a` | Trabalho atual: HTML limpo + CSS essencial feito à mão + paleta verde + `GEMINI.md` e `README.md`. |
| **`main`** | `afb35c7` | Base original antes dos ajustes da Fase 1 (ainda sem merge da `fase-1-html-css`). |
| **`CSS-e-Javascript-pré-montado`** | `4f73af9` | Protótipo visual e funcional completo (SPA + 12 temas + Pomodoro + Histórico + Toast + Áudio) usado como referência. |
| **`aprendizado-flask`** | `2fdb73e` | Branch anterior de estudo de Flask (contém o protótipo + primeira versão do `GEMINI.md`/`README.md`). |
| **`aprendizado-javascript`** | `afb35c7` | Branch anterior reservada para estudo isolado de JS (espelho da `main`). |
| **`Teste-Branch-antigravity`** | `a1663d3` | Branch antiga de teste inicial de CSS. |

### 3.3 Modelo de Dados Atual (Base Inicial de Tarefas)
No protótipo de referência, cada tarefa usa o seguinte contrato JSON:
```json
{
  "id": "uuid-ou-int",
  "titulo": "Estudar Cálculo",
  "tempo_minutos": 25,
  "ciclos": 2,
  "concluida": false,
  "criado_em": "2026-12-14T15:00:00.000Z"
}
```
Rotas REST previstas inicialmente:
* `GET /api/tarefas` — listar tarefas
* `POST /api/tarefas` — criar tarefa
* `PATCH /api/tarefas/<id>` — atualizar tarefa (ex.: marcar concluída)
* `DELETE /api/tarefas/<id>` — excluir tarefa

---

## 4. Lacuna Técnica: Do Projeto de Estudo ao SaaS Web + Mobile

Para que o planejamento no **Gemini / NotebookLM** leve em conta a realidade de engenharia, estas são as peças novas que surgem ao transformar o To Do Focus em um **SaaS com assinatura (Web + Mobile)**:

1. **Autenticação e Multi-usuário (Obrigatório):**
   * Hoje não existe login nem separação de dados por usuário.
   * No produto real, cada usuário precisa ter conta própria (E-mail/Senha e/ou Login com Google) e **isolamento estrito de dados** (`user_id` em todas as tabelas + Row Level Security / verificação de token JWT no back-end).
2. **Banco de Dados em Nuvem (Substituindo `localStorage` / SQLite em produção):**
   * **SQLite** continua ótimo apenas para aprendizado local, mas em produção multi-usuário + nuvem + sincronização Web/Mobile será necessário um banco gerenciado como **PostgreSQL (Supabase)** — tecnologia que o Alex já teve contato no BioHub-LAB e possui ótimo plano gratuito inicial.
   * **Novas entidades prováveis:** `usuarios`/`perfis`, `assinaturas`, `tarefas`, `sessoes_foco` (histórico sincronizado na nuvem), `projetos`/`tags`, `configuracoes_usuario`.
3. **Estratégia Web + Mobile (Decisão Arquitetural Crítica para 1 Dev Solo):**
   * **Opção A — Web App (PWA) + Empacotamento Nativo (Capacitor):** um único código web (HTML/CSS/JS ou futuro framework como React/Vue) vira site, PWA instalável e app Android/iOS com acesso a notificações. *Menor curva de aprendizado e reutiliza 100% do que o Alex está estudando agora.*
   * **Opção B — React (Web) + React Native / Expo (Mobile):** ecossistema muito forte para apps nativos e mercado de trabalho, compartilhando JavaScript/TypeScript. *Curva de aprendizado maior antes do lançamento.*
   * **Opção C — Flutter (Mobile + Web):** excelente no mobile, porém exige aprender Dart (foge de JS/Python) e tem Web menos natural para SEO/SaaS leve.
4. **Back-end e API:**
   * Pode seguir em **Python Flask** (ou evoluir para **FastAPI** / **Supabase Edge Functions + BaaS**) servindo **a mesma API** tanto para o Web quanto para o Mobile!
   * Precisa gerenciar: regras de negócio, validação de plano **Free vs Pro** no servidor (nunca confiar apenas no front-end!), webhooks de pagamento e envio de e-mails transacionais.
5. **Pagamentos e Lojas de Aplicativos (Impacto Direto na Margem!):**
   * **Web (Pix / Cartão):** gateways como **Stripe**, **Mercado Pago**, **Asaas** ou **AbacatePay** (taxas ~1% no Pix a ~4–5% no cartão, sem anuidade fixa).
   * **Google Play Store:** taxa única de registro US$ 25 + comissão de 15% nas assinaturas (programa de pequenos desenvolvedores).
   * **Apple App Store:** taxa **anual** de US$ 99/ano + exigência de Mac/build cloud para publicar + comissão de 15%.
   * *Nota estratégica:* começar validando na **Web / PWA** (e depois Android) permite atingir os primeiros assinantes pagantes sem queimar R$ 550+/ano na Apple antes de validar o produto!
6. **Segurança, LGPD e Jurídico Básico (Brasil):**
   * Variáveis sensíveis sempre em `.env` protegido por `.gitignore`.
   * Termos de Uso, Política de Privacidade (LGPD) e, ao começar a faturar de forma recorrente, avaliar formalização adequada (lembrando que atividade de desenvolvimento de software tem regras específicas no Simples Nacional vs MEI — vale conferir com contador quando validar as primeiras vendas).

---

## 5. Ecossistema de Trabalho Conectado (Fluxo do Alex)

```text
[ Gemini + NotebookLM ]  <-- Estratégia, Produto, Pesquisa, PRD, Negócio, Finanças
          ↕  (sincronizado via Google Drive — 5 TB)
[ Documentos Mestres ]   <-- CONTEXTO_PROJETO.md, PRDs, pesquisas, backlog
          ↕  (sincronizado via GitHub — PC ↔ Notebook)
[ Antigravity + Código ] <-- Implementação passo a passo + Mentoria técnica + GEMINI.md
```

* **No Gemini / NotebookLM:** pensar o negócio, pesquisar concorrentes, definir nicho, modelo Freemium vs Pro, preços, arquitetura de telas, PRD, plano de marketing/aquisição e metas financeiras.
* **No Google Drive (5 TB):** repositório central de documentos, planilhas, referências, briefings e exportações que alimentam o NotebookLM.
* **Aqui no Antigravity + GitHub:** transformar as decisões do PRD em código real, passo a passo, mantendo a didática para o Alex dominar CSS, JS, Back-end, Banco de Dados e Mobile — sempre atualizando o `GEMINI.md` e este `CONTEXTO_PROJETO.md` nos marcos importantes.

---

## 6. Sugestão de Pautas Iniciais para o Planejamento no Gemini / NotebookLM

Para aproveitar ao máximo este documento ao carregá-lo no NotebookLM/Gemini, vale atacar estas 6 decisões primeiro:

1. **Nicho e Proposta de Valor Única:** Para *quem* exatamente é o To Do Focus (ex.: estudantes universitários/concurseiros, devs, TDAH) e qual dor concreta ele resolve melhor que *Pomofocus*, *TickTick* e *Forest*?
2. **Definição do MVP Comercial (Versão 1.0 Vendável):** Quais são as 3 a 5 funcionalidades indispensáveis para lançar rápido e conseguir os **primeiros 10 assinantes pagantes** (em vez de passar 1 ano programando sem ninguém usar)?
3. **Matriz Plano Gratuito vs Plano Pro (Assinatura):** O que fica grátis para atrair usuários organicamente e o que justifica pagar mensal/anual? Qual o preço ideal (mensal + plano anual com desconto)?
4. **Decisão de Plataforma Inicial (Sequenciamento):** Lançar **Web + PWA (funciona no celular e PC) primeiro** para validar pagamento via Pix/Cartão e depois empacotar para Google Play/App Store, ou já mirar app nativo desde o dia 1?
5. **Arquitetura Técnica Enxuta (Custo ~R$ 0 no início):** Confirmar stack ideal para 1 desenvolvedor solo em formação (ex.: Front-end Web/PWA + Flask + Supabase PostgreSQL/Auth + gateway Pix/Cartão).
6. **Canal de Aquisição de Clientes (Com Orçamento Zero):** Como chegar nos primeiros 1.000 usuários gratuitos para converter 100–200 pagantes? (ex.: conteúdo orgânico *Build in Public* no TikTok/Instagram/YouTube Shorts, comunidades de estudos/faculdades, indicação dentro do app).
