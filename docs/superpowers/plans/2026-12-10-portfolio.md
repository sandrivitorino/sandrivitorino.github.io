# Portfólio Sandrine Vitorino — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Site de uma página, estilo Notion escuro, bilíngue (PT/EN), que apresenta Sandrine para vagas júnior/trainee e potenciais clientes.

**Architecture:** HTML + CSS + JavaScript puros, sem build e sem dependências. Todo o texto vive em `js/content.js` (`{ meta, pt, en }`). Módulos de lógica pura (texto, idioma, filtros, renderização em string HTML) são testados com `node --test`; a camada de DOM (`main.js`) só monta e liga eventos, e é verificada no navegador.

**Tech Stack:** HTML5, CSS (custom properties), JavaScript ES2020 em scripts clássicos, `node:test` (Node 20+), Git.

**Spec:** `docs/superpowers/specs/2026-12-10-portfolio-design.md`

## Global Constraints

- Sem framework, sem dependências de runtime, sem passo de build. Abrir `index.html` direto (`file://`) precisa funcionar: **scripts clássicos, nada de ES modules nem `fetch`**.
- Cada arquivo de lógica termina com o padrão duplo: `if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Portfolio = Object.assign(root.Portfolio || {}, api);` (dentro de `(function (root) { ... })(this);`).
- Tokens visuais (spec §5): fundo `#191919`; cartão `#252525`; borda `#2F2F2F`; hover `#2C2C2C`; texto `rgba(255,255,255,0.81)`; texto secundário `rgba(255,255,255,0.46)`; etiqueta fundo `rgba(255,255,255,0.09)` com cantos 3px; fonte `ui-sans-serif, -apple-system, "Segoe UI", Inter, Helvetica, Arial, sans-serif`; título ~40px/700, H2 ~24px/600, corpo 16px/1.5, cards 14px; coluna central ~708px; cantos dos cartões 4px; sem cor de destaque; sem sombras fortes.
- Proibido na página: "+ New", caixa branca atrás de botão, spinner, bloco "How to set up…", barras de porcentagem de habilidade, formulário embutido.
- PT é o padrão; EN só se não houver escolha salva e `navigator.languages[0]` começar com `en`. Escolha salva em `localStorage` (chave `portfolio-lang`) e refletida em `<html lang>` (`pt-BR` / `en`).
- Qualquer objeto do conteúdo com `pending: true` **não aparece**. Campos `null` não aparecem.
- Botão de código só quando `repoUrl` não é `null`. Hoje só `caderninho-app` e os repositórios de estudo são públicos; Worklog, Delivery SaaS e Quem Saiu? têm `repoUrl: null`.
- Destaques = exatamente `caderninho`, `worklog`, `delivery-saas`, nessa ordem. `quem-saiu` aparece só em "Todos".
- Nenhum fato inventado: todo texto de projeto vem dos READMEs listados na Task 4 ou da spec.
- Acessibilidade: abas com `role="tablist"/"tab"/"tabpanel"`, `aria-selected`, setas ← → trocam aba; `alt` em toda imagem; foco visível.

## Review Focus

1. **Troca de idioma com o detalhe de projeto aberto** → o detalhe é re-renderizado no novo idioma, sem fechar e sem perder a aba selecionada. (Task 6)
2. **Navegador em `pt-PT`, `en-GB`, `es-ES` ou sem `navigator.languages`** → `pt`, `en`, `pt`, `pt`. (Task 2)
3. **`localStorage` indisponível** (modo privado, `file://` com bloqueio) → ler e gravar não quebram; a página abre no idioma detectado. (Task 2)
4. **Conteúdo com `<`, `>`, `&` ou aspas** (ex.: "P&B", "`<dialog>`") → aparece como texto; só `**negrito**` vira tag. (Tasks 1 e 5)
5. **Celular de 360px** → apresentação empilha, grade de skills cai para 2 colunas, cards de projeto 1 coluna, sem rolagem horizontal. (Task 6)

## Estrutura de arquivos

```
index.html                 esqueleto: seções com pontos de montagem (ids)
css/tokens.css             custom properties da §5
css/styles.css             layout, componentes, responsivo
js/text.js                 escapeHtml, richText
js/i18n.js                 detectLanguage, readSavedLanguage, saveLanguage
js/content-helpers.js      visible, projectsForTab, findPending, sameShape
js/icons.js                icon(name) -> string SVG
js/render.js               funções que devolvem string HTML por seção
js/content.js              CONTENT = { meta, pt, en }
js/main.js                 monta a página, abas, idioma, detalhe do projeto
assets/img/caderninho/     hoje.png, cliente.png, clientes.png, extrato.png
assets/img/illustration-placeholder.svg
tools/check-publish.js     falha se houver pending ou ilustração provisória
tests/*.test.js            node --test
README.md
```

Ordem de carregamento em `index.html` (fim do `<body>`): `text.js`, `i18n.js`, `content-helpers.js`, `icons.js`, `render.js`, `content.js`, `main.js`.

---

### Task 1: Repositório e utilitários de texto

**Files:**
- Create: `.gitignore`, `js/text.js`, `tests/text.test.js`, `package.json`

**Interfaces:**
- Produces: `escapeHtml(value: any) -> string`; `richText(str: string) -> string` (escapa e depois converte `**x**` em `<strong>x</strong>`).

- [ ] **Step 1:** `git init` na raiz do projeto; `.gitignore` com `node_modules/`, `.DS_Store`. `package.json` mínimo: `{ "name": "portfolio", "private": true, "scripts": { "test": "node --test tests/", "check": "node tools/check-publish.js" } }`.
- [ ] **Step 2: Testes que falham** em `tests/text.test.js`:
  - `escapeHtml('<a href="x">P&B</a>') === '&lt;a href=&quot;x&quot;&gt;P&amp;B&lt;/a&gt;'`
  - `escapeHtml("it's") === 'it&#39;s'`; `escapeHtml(null) === ''`
  - `richText('crio **sistemas** reais') === 'crio <strong>sistemas</strong> reais'`
  - `richText('**<b>x</b>**') === '<strong>&lt;b&gt;x&lt;/b&gt;</strong>'`
  - `richText('a ** b')` não contém `<strong>` (asterisco solto fica como texto)
- [ ] **Step 3:** `npm test` → FAIL (módulo inexistente).
- [ ] **Step 4:** Implementar `js/text.js` com o padrão duplo das Global Constraints.
- [ ] **Step 5:** `npm test` → PASS.
- [ ] **Step 6:** `git add -A && git commit -m "chore: inicia portfólio com utilitários de texto"`

### Task 2: Idioma

**Files:**
- Create: `js/i18n.js`, `tests/i18n.test.js`

**Interfaces:**
- Produces:
  - `detectLanguage(saved: string|null, languages: string[]|undefined) -> 'pt'|'en'`
  - `readSavedLanguage(storage) -> 'pt'|'en'|null` (lê `portfolio-lang`; valor inválido ou exceção → `null`)
  - `saveLanguage(storage, lang) -> void` (exceção engolida)
  - `htmlLang(lang) -> 'pt-BR'|'en'`

- [ ] **Step 1: Testes que falham:**
  - `detectLanguage('en', ['pt-BR']) === 'en'`; `detectLanguage('pt', ['en-US']) === 'pt'`
  - `detectLanguage(null, ['en-GB']) === 'en'`; `(null, ['pt-PT']) === 'pt'`; `(null, ['es-ES']) === 'pt'`; `(null, undefined) === 'pt'`; `(null, []) === 'pt'`
  - `detectLanguage('fr', ['en-US']) === 'en'` (salvo inválido é ignorado)
  - `readSavedLanguage({ getItem() { throw new Error('blocked'); } }) === null`
  - `readSavedLanguage({ getItem: () => 'xx' }) === null`
  - `saveLanguage({ setItem() { throw new Error('blocked'); } }, 'en')` não lança
  - `htmlLang('pt') === 'pt-BR'`, `htmlLang('en') === 'en'`
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar `js/i18n.js`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** `git commit -am "feat: detecção e preferência de idioma"` (com `git add` dos novos arquivos).

### Task 3: Modelo de conteúdo e filtros

**Files:**
- Create: `js/content-helpers.js`, `tests/content-helpers.test.js`

**Interfaces:**
- Formato de uma árvore de idioma `L` (usado por todas as tasks seguintes):
  ```
  L = {
    ui: { title, viewProjects, contactMe, skillsTitle, projectsTitle, experienceTitle,
          educationTitle, contactTitle, footer, close, codeLink, demoLink, inProgress,
          problem, solution, decisions, stack, noPublicCode,
          tabs: { skills: { backend, frontend, tools, languages },
                  projects: { featured, all, studies } } },
    hero: { greeting, paragraphs: string[], illustration: { src, alt, placeholder: boolean } },
    skills: { backend: Skill[], frontend: Skill[], tools: Skill[], languages: Skill[] },
    projects: Project[],
    experience: Experience[],
    education: Education[],
    contact: { intro, links: Link[] }
  }
  Skill = { name, icon, pending? }
  Project = { id, kind: 'project'|'study', featured: boolean, status: null|'in-progress',
              title, summary, result: string|null, tags: string[], icon,
              cover: { src, alt } | null, problem: string|null, solution: string|null,
              decisions: string[], stack: string[], repoUrl: string|null,
              demoUrl: string|null, pending? }
  Experience = { org, role, roleDetail, period, bullets: { text, pending? }[] }
  Education = { title, provider, period, status, pending? }
  Link = { label, url, icon, pending }
  ```
  `CONTENT = { meta: { name, githubUrl }, pt: L, en: L }`.
- Produces:
  - `visible(items: object[]) -> object[]` (remove `pending === true`)
  - `projectsForTab(projects: Project[], tab: 'featured'|'all'|'studies') -> Project[]` — `featured`: `featured === true` na ordem do array; `all`: todos visíveis, projetos antes de estudos; `studies`: `kind === 'study'`. Sempre depois de `visible`.
  - `findPending(content) -> string[]` — caminhos tipo `pt.skills.languages[1]` de todo objeto com `pending: true`, mais `pt.hero.illustration` quando `placeholder === true`.
  - `sameShape(a, b) -> string[]` — caminhos onde as árvores diferem em chaves, tipo ou tamanho de array (vazio = iguais).

- [ ] **Step 1: Testes que falham** com uma fixture pequena criada no próprio teste:
  - `visible([{a:1},{a:2,pending:true}])` tem tamanho 1
  - fixture com 4 projetos (`p1` featured, `p2` não featured, `s1` study, `p3` featured pending) → `featured` = `['p1']`, `all` = `['p1','p2','s1']`, `studies` = `['s1']`
  - `findPending` encontra `pt.skills.languages[0]` e `pt.hero.illustration` numa fixture com esses dois casos, e devolve `[]` numa fixture limpa
  - `sameShape({a:[1,2],b:{c:''}}, {a:[1],b:{c:'',d:1}})` contém `a` e `b.d`
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar `js/content-helpers.js`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: filtros e verificações do conteúdo`.

### Task 4: Conteúdo PT/EN

**Files:**
- Create: `js/content.js`, `tests/content.test.js`

**Interfaces:**
- Consumes: formato `L` e helpers da Task 3.
- Produces: `CONTENT` (global `window.PORTFOLIO_CONTENT` no navegador, `module.exports` no Node).

**Fontes (só leitura, não copiar outros arquivos):**
- Caderninho: `C:\Users\vonvi\OneDrive\Documentos\notinha-on\README.md`
- Worklog: `C:\Users\vonvi\OneDrive\Documentos\worklog-dev\worklog\README.md`
- Delivery SaaS: `C:\Users\vonvi\projetos\delivery-saas\README.md`
- Quem Saiu?: `C:\Users\vonvi\quem-saiu\README.md`
- Experiência, cursos e posicionamento: a spec (§6 e §8).

**Texto fixo (copiar como está):**
- `pt.hero.greeting`: `Olá, eu sou Sandrine.`
- `pt.hero.paragraphs`:
  1. `Sou estudante de **Engenharia de Software** (formatura em dezembro de 2026) e crio **sistemas que resolvem problemas reais de pequenos comércios**.`
  2. `Meu projeto principal, o **Caderninho**, substituiu o caderno de fiado do açougue da minha família: faz as contas, avisa quem vence no dia e cobra pelo WhatsApp em dois toques. Trabalho principalmente com **Java e Spring Boot**.`
- `en.hero.greeting`: `Hi, I'm Sandrine.`
- `en.hero.paragraphs`:
  1. `I'm a **Software Engineering** student (graduating December 2026) who builds **software that solves real problems for small businesses**.`
  2. `My main project, **Caderninho**, replaced the paper store-credit notebook at my family's butcher shop: it does the math, flags who is due today, and sends payment reminders over WhatsApp in two taps. I work mainly with **Java and Spring Boot**.`
- `ui.title`: `Portfólio` / `Portfolio`. Abas de projetos: `Destaques`/`Featured`, `Todos`/`All projects`, `Estudos`/`Studies`. Abas de skills: `Back-end`, `Front-end`, `Ferramentas`/`Tools`, `Idiomas`/`Languages`.
- Experiência: cargo `Assistente de Comunicação` + `roleDetail` `com atuação em suporte técnico e operação do sistema legislativo`; período `2025 · 1 ano`; bullets exatamente os seis da spec §8. `org`: `Câmara Municipal` (cidade entra depois). Um 7º bullet com os números (`Atendi [N] vereadores em cerca de [N] sessões por semana.`) com `pending: true`.
- Educação: `Bacharelado em Engenharia de Software` · `provider: null` (instituição entra depois; o item fica visível sem ela) · `Conclusão em dez/2026` / `Graduating Dec 2026`; `Java Completo — Programação Orientada a Objetos` · Nélio Alves (Udemy) · `Concluído`; `Curso de Front-end (HTML, CSS, JavaScript)` · Gustavo Guanabara, Curso em Vídeo (YouTube) · `2022–2023`; `Google UX Design` · Coursera · `Cursado; certificado não emitido` / `Completed coursework; certificate not issued`.
- Skills: Back-end `Java, Spring Boot, JPA/Hibernate, PostgreSQL, MongoDB, Flyway, JUnit`; Front-end `HTML, CSS, JavaScript, Thymeleaf, PWA`; Ferramentas `Git/GitHub, Docker, IntelliJ IDEA, VS Code, Postman, Photoshop, Canva, CapCut` + `Figma` com `pending: true`; Idiomas `Português (nativo)` + `Inglês (nível a confirmar)` com `pending: true`.
- Contato: `GitHub` (`https://github.com/sandrivitorino`), `LinkedIn`, `E-mail`, `WhatsApp`, todos `pending: true` com `url: ''` exceto o GitHub, que também fica `pending: true` até Sandrine confirmar a lista.
- `hero.illustration`: `{ src: 'assets/img/illustration-placeholder.svg', alt: 'Ilustração em traço de uma pessoa usando notebook' / EN equivalente, placeholder: true }`.

**Projetos (redigir a partir dos READMEs, linguagem de negócio no `summary`, técnica em `decisions`):**
- `caderninho` — featured, `cover` = `assets/img/caderninho/hoje.png`, `result`: `Em uso diário no açougue da família` / `In daily use at my family's butcher shop`, `repoUrl: 'https://github.com/sandrivitorino/caderninho-app'`.
- `worklog` — featured, `cover: null`, `repoUrl: null`.
- `delivery-saas` — featured, `status: 'in-progress'`, `cover: null`, `repoUrl: null`, `result: null`.
- `quem-saiu` — não featured, `cover: null`, `repoUrl: null`.
- Estudos (`kind: 'study'`, `cover: null`, `problem/solution: null`, `decisions: []`, `repoUrl` = `https://github.com/sandrivitorino/<nome>`): `chess-system-java`, `workshop-springboot4-jpa`, `workshopmongo`, `demo-dao-jdbc`, `JavaEE-JPA-Hibernate`, `banco-de-dados-JDBC`, `generics-set-map`, `programacaoFuncional-expressoesLambda`, `heranca-polimorfismo`, `interfaces`, `tratamento-de-excecoes`, `trabalhando-com-arquivos`. Título legível + uma linha sobre o tema.

- [ ] **Step 1: Testes que falham** em `tests/content.test.js` (carregando `js/content.js` e os helpers):
  - `sameShape(CONTENT.pt, CONTENT.en)` deep-equals `[]`
  - `projectsForTab(CONTENT.pt.projects, 'featured').map(p => p.id)` deep-equals `['caderninho','worklog','delivery-saas']`
  - `quem-saiu` está em `all` e não em `featured`
  - todo `repoUrl` não nulo começa com `https://github.com/sandrivitorino/`; `worklog`, `delivery-saas`, `quem-saiu` têm `repoUrl === null`
  - todo `cover` não nulo aponta para arquivo existente (`fs.existsSync`) e tem `alt` não vazio, nos dois idiomas
  - nenhum texto contém `TODO`, `lorem` ou `[N]` fora de objetos `pending: true`
  - `pt.hero.paragraphs` e `en.hero.paragraphs` são exatamente os textos fixos acima
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Escrever `js/content.js` (e copiar os quatro PNG do Caderninho de `C:\Users\vonvi\OneDrive\Documentos\notinha-on\docs\imagens\` para `assets/img/caderninho/`).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: conteúdo em português e inglês`.

### Task 5: Renderização

**Files:**
- Create: `js/icons.js`, `js/render.js`, `tests/render.test.js`

**Interfaces:**
- Consumes: `escapeHtml`, `richText`, `visible`, `projectsForTab`.
- Produces (todas devolvem string HTML; todo texto passa por `escapeHtml` ou `richText`):
  - `icon(name: string) -> string` — SVG inline 16px, `aria-hidden="true"`; nome desconhecido → ícone genérico. Nomes usados no conteúdo: `java, spring, database, leaf, test, html, css, js, pwa, git, docker, editor, api, image, video, palette, globe, folder, mail, linkedin, github, whatsapp, book`.
  - `renderHero(L) -> string`
  - `renderSkillPanel(skills: Skill[]) -> string` — grade de cartões; `pending` omitido
  - `renderProjectCards(projects: Project[], ui) -> string` — card com `data-project-id`, capa ou capa de ícone, título com ícone de pasta, `summary`, `result` (se houver), etiquetas, etiqueta `ui.inProgress` quando `status === 'in-progress'`
  - `renderProjectDetail(project: Project, ui) -> string` — seções Problema/Solução/Decisões/Stack só quando têm conteúdo; botão de código só com `repoUrl`; sem `repoUrl` mostra `ui.noPublicCode`
  - `renderExperience(items: Experience[]) -> string`, `renderEducation(items: Education[]) -> string` (omitem `null` e `pending`)
  - `renderContact(contact) -> string` — só links visíveis; sem nenhum, só o texto `intro`

- [ ] **Step 1: Testes que falham:**
  - `renderSkillPanel([{name:'Java',icon:'java'},{name:'Figma',icon:'palette',pending:true}])` contém `Java` e não contém `Figma`
  - `renderProjectCards([{...base, title:'A & B'}], ui)` contém `A &amp; B`
  - card com `status:'in-progress'` contém o texto de `ui.inProgress`
  - `renderProjectDetail({...base, repoUrl:null}, ui)` não contém `href="https://github.com` e contém `ui.noPublicCode`
  - `renderProjectDetail({...base, repoUrl:'https://github.com/sandrivitorino/x'}, ui)` contém esse `href` com `target="_blank"` e `rel="noopener"`
  - `renderProjectDetail` com `decisions: []` não contém o título `ui.decisions`
  - `renderEducation([{title:'X', provider:null, period:'2026', status:'Em curso'}])` não contém `null`
  - `renderContact({intro:'Oi', links:[{label:'E-mail',url:'',icon:'mail',pending:true}]})` não contém `<a`
  - `renderHero(L)` com `paragraphs:['crio **x**']` contém `<strong>x</strong>`
  - `icon('nao-existe')` devolve string começando com `<svg`
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar `js/icons.js` e `js/render.js`.
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: renderização das seções`.

### Task 6: Página, estilo e interação

**Files:**
- Create: `index.html`, `css/tokens.css`, `css/styles.css`, `js/main.js`, `assets/img/illustration-placeholder.svg`

**Interfaces:**
- Consumes: tudo das Tasks 1–5 via `window.Portfolio` e `window.PORTFOLIO_CONTENT`.
- `index.html`: `<html lang="pt-BR">`, `<meta name="viewport">`, título `Sandrine Vitorino · Portfólio`, seletor `PT | EN` (dois `<button aria-pressed>`) no canto superior direito, `<main>` com `#hero`, `#skills`, `#projects`, `#experience`, `#education`, `#contact`, `<footer>`, e um `<dialog id="project-detail">`.
- `main.js` guarda estado `{ lang, skillsTab, projectsTab, openProjectId }` e tem `render()` que redesenha tudo a partir do estado.

- [ ] **Step 1:** `tokens.css` com as custom properties das Global Constraints; `styles.css` com layout (coluna 708px, apresentação em grid 2 colunas que empilha abaixo de 720px), abas (sublinhado 2px na ativa, linha divisória fina), grade de skills (3 colunas → 2 abaixo de 560px), cards de projeto (2 colunas → 1 abaixo de 560px; capa 16:10 com `object-fit: cover`; capa de ícone centralizada em `#2F2F2F`), etiquetas, botões (Ver projetos: fundo claro e texto escuro; Fale comigo: borda), `<dialog>` estilo página Notion (largura máx. 720px, fundo `#191919`, `::backdrop` escuro), foco visível (`outline` 2px `rgba(255,255,255,0.5)`).
- [ ] **Step 2:** `illustration-placeholder.svg`: desenho simples em traço branco de pessoa com notebook, fundo transparente.
- [ ] **Step 3:** `main.js`: ao carregar, `lang = detectLanguage(readSavedLanguage(localStorage), navigator.languages)`; `render()`; cliques nas abas e setas ← → (`keydown` no tablist) mudam o estado; clicar ou Enter num card abre o `<dialog>` com `renderProjectDetail`; fechar por botão, `Esc` e clique no backdrop; trocar idioma chama `saveLanguage`, atualiza `document.documentElement.lang = htmlLang(lang)`, `aria-pressed`, e re-renderiza **inclusive o detalhe aberto** (Review Focus 1). "Ver projetos" e "Fale comigo" rolam suavemente até `#projects` e `#contact`. Seções sem nenhum item visível são escondidas inteiras.
- [ ] **Step 4: Verificar no navegador** (abrir `index.html` no painel do navegador):
  - visual bate com a referência (fundo, cartões, tipografia, espaçamento); nenhum item proibido das Global Constraints
  - PT → EN → PT troca todo o texto, atualiza `<html lang>` e persiste após recarregar
  - abrir o Caderninho, trocar idioma com o detalhe aberto → detalhe muda de idioma e continua aberto
  - abas por teclado (Tab até a aba, ← →); `Esc` fecha o detalhe
  - Worklog/Delivery/Quem Saiu? sem botão de código; Caderninho com botão que abre o GitHub
  - largura 360px: sem rolagem horizontal, tudo empilhado (Review Focus 5)
  - console sem erros
- [ ] **Step 5:** `npm test` → PASS (nada quebrou).
- [ ] **Step 6:** Commit `feat: página, estilo Notion e interações`.

### Task 7: Checagem de publicação e README

**Files:**
- Create: `tools/check-publish.js`, `tests/check-publish.test.js`, `README.md`

**Interfaces:**
- Consumes: `findPending`, `CONTENT`.
- Produces: `checkPublish(content) -> { ok: boolean, problems: string[] }`; executado como script, imprime cada problema e sai com código 1 se `!ok`.

- [ ] **Step 1: Testes que falham:** `checkPublish` de uma fixture com um `pending` → `ok === false` e `problems` contém o caminho; fixture limpa → `ok === true`.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar `tools/check-publish.js` (exporta `checkPublish`; quando `require.main === module`, roda sobre `js/content.js`).
- [ ] **Step 4:** `npm test` → PASS; `npm run check` → sai com 1 listando as pendências atuais (esperado hoje: contatos, Figma, inglês, números da Câmara, ilustração).
- [ ] **Step 5:** `README.md` em português, escrito para Sandrine defender numa entrevista: o que é, como abrir (duplo clique no `index.html`), como rodar os testes, mapa dos arquivos (uma frase por arquivo), **como adicionar um projeto** (editar `content.js` nos dois idiomas; `sameShape` avisa se esquecer um), como liberar um item pendente, por que scripts clássicos e não ES modules, e o checklist antes de publicar (`npm run check` limpo; texto revisado por Sandrine; publicar em GitHub Pages ou Cloudflare Pages).
- [ ] **Step 6:** Commit `docs: checagem de publicação e README`.
