# Contexto do Estudante e Diretrizes para Agentes de IA (`GEMINI.md`)

> **Última atualização:** 29 de Novembro de 2026  
> **Repositório:** `To-do-List` — Projeto **To Do Focus** (`https://github.com/AlexandreHSSantos/To-do-List`)  
> **Autor:** Alexandre Henrique Souza Santos (Alex) — 18 anos, Trindade/Goiânia (GO)

Este arquivo fornece contexto persistente para o **Antigravity / Gemini** entre as **duas máquinas de trabalho do Alex (PC e notebook, sincronizadas via Git)** sobre quem ele é, a arquitetura e organização de *branches* do **To Do Focus**, o ponto exato de parada nos estudos e as regras de condução didática.

---

## 1. Perfil do Estudante e Contexto Geral

* **Formação principal:** Graduando no **2º período de Ciência da Computação** (noturno) na **UniALFA** (Goiânia - GO), iniciado em 2026/1. Concilia graduação presencial, trabalho de meio período e estudos práticos diários.
* **Trilhas e projetos relacionados:**
  * **BioHub-LAB (UniALFA):** Gerente de Execução e Dev Front-end em equipe de 8 alunos (HTML5 semântico, WAI-ARIA, CSS3 puro, Vanilla JS, Flask serverless na Vercel, Firebase Auth JWT e Supabase PostgreSQL/Storage). A experiência prática de Full-Stack adquirida lá serve de referência direta para a evolução deste projeto.
  * **Curso Autônomo de ADS (`ADS-Autonomo`):** Trilha complementar de 5 semestres (~580h) em C, Matemática Discreta, Arquitetura de Computadores, Java e Sistemas de Informação.
  * **Laboratório de Base (`Aprendizado_de_Programacao`):** Exercícios fundamentais de Portugol, Python, C, HTML, CSS e JS.

---

## 2. Arquitetura e Estado Atual deste Repositório (`To-do-List` / To Do Focus)

O repositório preserva duas fases da evolução e utiliza *branches* com propósitos pedagógicos distintos:

1. **Fase 1 — Origem em Terminal (`To-do-List_py/Projeto To do List_py.py`):**
   * Script em Python CLI com menu de 5 opções, listagem/conclusão de tarefas, cronômetro em terminal e estrutura inicial com `json` (`tarefas.json`). Mantido como registro histórico da concepção do projeto.
2. **Fase 2 — Aplicação Web SPA (`To-do-List_Site/`):**
   * **Na branch `CSS-e-Javascript-pré-montado`:** protótipo completo da SPA **To Do Focus** (3 abas: *Principal*, *Histórico* e *Conta*; barra inferior fixa; seletor modal com 12 temas de cores; CSS Grid `1.6fr 1fr`; notificações *Toast*, áudio via Web Audio API e camada de dados isolada em 4 funções assíncronas em `Scripts.js`).
   * **Na branch `main`:** reconstrução modular passo a passo (`index.html` inicial com cabeçalho e 3 seções; `CSS/Styles.css` e `Scripts.js` vazios).
   * **Na branch `aprendizado-javascript` *(criada a partir da `main`)*:** reservada para o Alex aprender **JavaScript do zero** na prática, mantendo `Scripts.js` e `Styles.css` vazios para preenchimento manual futuro.
   * **Na branch `aprendizado-flask` *(criada a partir de `CSS-e-Javascript-pré-montado` — foco atual)*:** reservada para aprender **Python Flask + Banco de Dados + Integração Front-end ↔ Back-end** sem precisar brigar com a construção do JS de interface ao mesmo tempo (o `Scripts.js` já vem pronto e a integração acontecerá apenas nas 4 funções CRUD da camada de dados: `listarTarefas`, `criarTarefa`, `atualizarTarefa`, `excluirTarefa`).
   * *Pontos técnicos observados no `index.html` da `main` / `aprendizado-javascript` para revisar quando retomar o front-end:* na linha 19 há um `<link rel="shortcut icon">` dentro do `<button id="tema-botao">` (ideal usar `<img>` ou SVG no corpo, e `<link rel="icon">` no `<head>`), e nas linhas 55–75 alguns atributos `id` contêm espaços/acentos (`id="minutos focados"`), boa oportunidade para padronizar em `kebab-case`.
3. **Fase 3 — Trilha Atual de Aprendizado Full-Stack (Branch `aprendizado-flask`):**
   * **Objetivo:** Dominar como Front-end, Flask e Banco de Dados se conectam na prática para aplicar tanto no **To Do Focus** quanto no projeto da faculdade (**BioHub-LAB**, que usa Flask + PostgreSQL/Supabase).
   * **Estratégia acordada:** Começar com **SQLite** (local, embutido no Python, sem configuração externa) para fixar tabelas, SQL e CRUD com Flask, evoluindo depois para **Supabase (PostgreSQL)** com `.env` protegido por `.gitignore`.
   * **Roteiro e ponto exato de parada:**
     * ✅ **Aula 0 (Concluída):** Arquitetura em 3 camadas (Front-end ↔ Flask via HTTP/JSON ↔ Banco de Dados), por que o navegador não acessa o banco diretamente, fluxo de uma requisição e os 4 verbos HTTP do CRUD (`POST`, `GET`, `PATCH`/`PUT`, `DELETE`).
     * 🔜 **Aula 1 (Próximo passo — em andamento):** Criar `.gitignore` na raiz, criar pasta `backend/`, configurar ambiente virtual `.venv`, instalar `flask` e `flask-cors`, escrever o primeiro `backend/app.py` com rota `/api/status` e testar no navegador (`http://127.0.0.1:5000/api/status`).
     * ⏳ **Aula 2:** API em memória (lista Python) com rotas `GET`/`POST` em `/api/tarefas` para dominar rotas, JSON e códigos HTTP.
     * ⏳ **Aula 3:** Conectar o `Scripts.js` ao Flask (`fetch` + CORS) e inspecionar requisições na aba *Network*.
     * ⏳ **Aula 4:** Persistência real com **SQLite** (criação de tabela e substituição da lista em memória).
     * ⏳ **Aula 5:** CRUD completo (`POST`, `GET`, `PATCH`, `DELETE`) funcionando ponta a ponta no To Do Focus (e ponte conceitual para PostgreSQL/Supabase).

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
