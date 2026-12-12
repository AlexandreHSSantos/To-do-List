# Contexto do Estudante e Diretrizes para Agentes de IA (`GEMINI.md`)

> **Última atualização:** 12 de Dezembro de 2026  
> **Repositório:** `To-do-List` — Projeto **To Do Focus** (`https://github.com/AlexandreHSSantos/To-do-List`)  
> **Autor:** Alexandre Henrique Souza Santos (Alex) — 18 anos, Trindade/Goiânia (GO)

Este arquivo fornece contexto persistente para o **Antigravity / Gemini** entre as **duas máquinas de trabalho do Alex (PC e notebook, sincronizadas via Git)** sobre quem ele é, a arquitetura e organização de *branches* do **To Do Focus**, o ponto exato de parada nos estudos e as regras de condução didática.

---

## 1. Perfil do Estudante e Contexto Geral

* **Formação principal:** Graduando no **2º período de Ciência da Computação** (noturno) na **UniALFA** (Goiânia - GO), iniciado em 2026/1. Concilia graduação presencial, trabalho de meio período e estudos práticos diários.
* **Trilhas e projetos relacionados:**
  * **BioHub-LAB (UniALFA — Entregue em Dez/2026):** Gerente de Execução e Dev Front-end em equipe de 8 alunos (HTML5 semântico, WAI-ARIA, CSS3 puro, Vanilla JS, Flask serverless na Vercel, Firebase Auth JWT e Supabase PostgreSQL/Storage). Com o projeto entregue, o foco principal agora é construir o **To Do Focus** do zero entendendo cada camada (CSS + JS + Flask + Banco) antes de retomar o `ADS-Autonomo`.
  * **Curso Autônomo de ADS (`ADS-Autonomo`):** Trilha complementar de 5 semestres (~580h) em C, Matemática Discreta, Arquitetura de Computadores, Java e Sistemas de Informação.
  * **Laboratório de Base (`Aprendizado_de_Programacao`):** Exercícios fundamentais de Portugol, Python, C, HTML, CSS e JS.

---

## 2. Arquitetura e Estado Atual deste Repositório (`To-do-List` / To Do Focus)

O repositório preserva duas fases da evolução e utiliza *branches* com propósitos pedagógicos distintos:

1. **Fase 1 — Origem em Terminal (`To-do-List_py/Projeto To do List_py.py`):**
   * Script em Python CLI com menu de 5 opções, listagem/conclusão de tarefas, cronômetro em terminal e estrutura inicial com `json` (`tarefas.json`). Mantido como registro histórico da concepção do projeto.
2. **Fase 2 — Aplicação Web SPA (`To-do-List_Site/`):**
   * **Na branch `CSS-e-Javascript-pré-montado`:** protótipo completo da SPA **To Do Focus** (mantida intocada apenas como **referência visual e funcional**).
   * **Na branch `main`:** base limpa com o `index.html` escrito manualmente pelo Alex (`CSS/Styles.css` e `Scripts.js` vazios), onde as fases concluídas serão integradas via merge.
   * **Na branch `fase-1-html-css` *(ativa agora — criada a partir da `main`)*:** branch de trabalho da **Fase 1** para revisar/completar o `index.html` e construir o CSS essencial do zero (já inclui `GEMINI.md` e `README.md` trazidos para sincronização).
   * **Branches anteriores de estudo (`aprendizado-flask`, `aprendizado-javascript`):** mantidas no histórico local/remoto; a trilha unificada agora segue por fases a partir da `main`.
3. **Plano Mestre de Aprendizado Full-Stack (Estratégia "Fatias Verticais" — Núcleo Primeiro, Extras Depois):**
   * **Objetivo:** Aprender os fundamentos reais de **CSS + JavaScript + Flask + Banco de Dados (SQLite → Supabase/PostgreSQL)** construindo o **To Do Focus** de verdade sobre o HTML que o Alex já escreveu — sem "código no escuro".
   * **Fases e ponto exato de parada:**
     * ✅ **Aula 0 (Concluída anteriormente):** Arquitetura em 3 camadas (Front-end ↔ Flask via HTTP/JSON ↔ Banco de Dados), por que o navegador não acessa o banco diretamente e os 4 verbos HTTP do CRUD (`POST`, `GET`, `PATCH`/`PUT`, `DELETE`).
     * ✅ **Fase 1 — HTML Limpo + CSS Essencial *(branch `fase-1-html-css` — concluída!)*:**
       * ✅ **Aula 1:** Revisão e completude do `To-do-List_Site/index.html` (`<img>`, `id`s em `kebab-case`, botões do timer, `<form id="form-tarefa">` com `required`, `<nav>` com `data-aba` e `<script defer>`).
       * ✅ **Aula 2:** Reset CSS (`box-sizing: border-box`), Box Model, variáveis `:root`, controle de abas (`.aba` / `.aba.ativa`), `.cartao`, `box-shadow` (coordenadas X/Y/blur/cor) e seletores `#` vs `.` no `CSS/Styles.css`.
       * ✅ **Aula 3:** Layout com **Flexbox**, **CSS Grid (`1.6fr 1fr`, `align-items: start`)**, unidades `rem`, `:hover`, barra inferior fixa (`position: fixed`) e responsividade mobile via `@media` (falta apenas corrigir `font-weight: 600px` → `600` na linha 101 e fazer commit/push do checkpoint).
     * 🔜 **Fase 2 — JavaScript Básico *(próximo passo)*:**
       * **Aula 1:** Selecionar elementos do DOM (`getElementById`, `querySelectorAll`) e eventos (`addEventListener`) para fazer a troca entre as 3 abas (*Principal*, *Histórico*, *Conta*) funcionar.
       * **Aula 2:** Arrays, objetos, `evento.preventDefault()` no `<form>` e criação dinâmica de tarefas (`<li>`) na tela (adicionar, concluir e remover na memória do JS).
       * **Aula 3:** Cronômetro Pomodoro básico (`setInterval` / `clearInterval`) nos botões Iniciar, Pausar e Zerar.
     * ⏳ **Fase 3 — Back-end Básico com Flask:** `.gitignore`, pasta `backend/`, `.venv`, servidor `/api/status` e rotas REST `/api/tarefas` em memória.
     * ⏳ **Fase 4 — Integração Front-end ↔ Back-end:** `flask-cors`, `fetch()` com `async/await` no `Scripts.js` e inspeção na aba *Network* do DevTools.
     * ⏳ **Fase 5 — Banco de Dados Real & Evolução:** **SQLite** com Python (tabela `tarefas`, CRUD SQL parametrizado contra SQL Injection) → ponte para **PostgreSQL/Supabase** com `.env` → extras (Histórico persistido, Conta, Temas e Som).

---

## 3. Diretrizes Pedagógicas e Técnicas para o Agente

1. **Respeite o propósito de fixação manual na `main`:**
   * O Alex reconstruiu o front-end em módulos justamente para **não depender de código pronto no escuro**.
   * A menos que ele peça explicitamente geração direta de arquivos, atue como mentor/par de programação: explique cada propriedade CSS, seletor, evento de DOM, `fetch`/`async` ou rota Flask, permitindo que ele compreenda e escreva conscientemente.
2. **Padrões técnicos deste projeto:**
   * **Front-end:** HTML5 semântico, acessibilidade (atributos ARIA, botões/formulários adequados, `id`s válidos sem espaços), CSS3 puro organizado com variáveis `:root`, Flexbox e CSS Grid, e Vanilla JS modularizado com nomes semânticos claros em português.
   * **Back-end & Segurança:** Python Flask com rotas REST claras, tratamento de CORS, validação de dados e integração com Supabase. **Jamais exponha chaves secretas (`SUPABASE_SERVICE_ROLE_KEY`, credenciais `.env`) em código versionado** — garanta sempre `.gitignore` configurado antes de criar `.env`.

---

## 4. Protocolo de Atualização Evolutiva (Sincronização PC ↔ Notebook)

* **Obrigatório a cada sessão de estudo/chat:** atualize este `GEMINI.md` com o novo ponto exato de parada, decisões técnicas, branches criadas e próximos passos, pois o Alex alterna entre o **PC e o notebook** usando o mesmo repositório Git — este arquivo é a memória compartilhada entre as duas máquinas.
* Sempre que houver marcos maiores (conclusão de etapas do Flask/SQLite/Supabase ou da reconstrução na `main`/`aprendizado-javascript`), atualize também o `README.md` na raiz do repositório.
