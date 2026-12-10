# Portfólio v2 — Plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesenhar o portfólio (Hermit, Liquid Glass, claro/escuro, apresentação opção E, motion, layout sem buracos), criar o editor visual `editar.html` e preparar a publicação no GitHub Pages.

**Architecture:** Evolui a v1 (HTML/CSS/JS puros, scripts clássicos com o padrão duplo Node/navegador, `node --test`). Lógica nova fica em módulos puros testados (`content-rules`, `theme`, `hero-typing`, `content-serialize`); DOM e visual são verificados no navegador contra as demonstrações aprovadas.

**Tech Stack:** HTML5, CSS (custom properties, `backdrop-filter`), JavaScript ES2020 clássico, File System Access API (editor), `node:test`, GitHub Actions + GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-10-portfolio-v2-design.md` (v2) e `docs/superpowers/specs/2026-12-10-portfolio-design.md` (v1, vale no que a v2 não muda). Referências visuais: `.superpowers/brainstorm/2c-previa-v2.html` (página inteira, temas, vidro, motion, opção E com cursor) e `.superpowers/brainstorm/4-espacos-sobrando.html` (P-B e S-A).

## Global Constraints

- Sem framework, sem dependências de runtime, sem build; scripts clássicos; abre por `file://`; padrão duplo `module.exports` / `root.Portfolio` em todo módulo de lógica.
- Tokens dos temas exatamente os da spec v2 §5.3; curvas `--ease: cubic-bezier(.2,.8,.2,1)` e `--ease-spring: cubic-bezier(.34,1.36,.64,1)`; tempos da spec §5.6 e §5.7.
- Hermit (`assets/fonts/hermit/*.otf`, OFL, sem modificação) só nos elementos da spec §5.1; parágrafos em `ui-sans-serif, -apple-system, "Segoe UI", Inter, Helvetica, Arial, sans-serif`. Nenhuma cor de sintaxe.
- `prefers-reduced-motion: reduce` desliga toda animação e mostra o texto completo. Sem `backdrop-filter` → fundo sólido legível.
- Sem layout shift na apresentação; 1º parágrafo e botões visíveis desde o primeiro quadro.
- Chaves de `localStorage`: `portfolio-lang` (v1) e `portfolio-theme`.
- Itens `pending: true` nunca aparecem; `npm run check` bloqueia publicação.
- Editor: só grava JavaScript gerado por serialização e só grava conteúdo que passa em `validateContent`.
- Nada é enviado ao GitHub sem Sandrine executar/autorizar no navegador dela.

## Review Focus

1. **Troca de idioma durante a digitação** → texto completo no novo idioma, um único cursor, nada duplicado. (Task 5)
2. **Texto com aspas, `\`, quebras de linha, `</script>`, emoji e acentos salvo pelo editor** → o arquivo gerado carrega e é igual ao conteúdo editado. (Task 6)
3. **Sem tema salvo e sistema claro / `localStorage` bloqueado** → abre claro / não quebra. (Task 2)
4. **Abas com 1, 2, 3, 4 e 16 projetos** → o primeiro é banner; se sobrar um sozinho no fim, também é banner; nunca célula vazia. (Task 4)
5. **Tela de 320px** → barra do topo cabe, abas rolam na horizontal, página sem rolagem horizontal. (Task 5)

## Estrutura de arquivos (novos e alterados)

```
js/content-rules.js        validateContent, coverPaths            (novo)
js/theme.js                initialTheme, readSavedTheme, saveTheme, themeToCss, THEME_KEYS (novo)
js/hero-typing.js          segments                               (novo)
js/content-serialize.js    serializeContent                       (novo)
js/content.js              + theme, inglês, segunda-feira, ilustração final
js/render.js               cards de projeto com banner (P-B)
js/main.js                 temas, opção E, motion, revelar, prévia do editor
css/tokens.css, css/styles.css   redesign
index.html                 barra de vidro, comentários //, ilustração inline
editar.html, editor/editor.js, editor/editor.css   editor visual (novo)
.github/workflows/deploy.yml                       testes + Pages (novo)
tests/*.test.js            regras no lugar dos retratos
README.md                  editar e publicar
```

---

### Task 1: Regras permanentes do conteúdo + conteúdo novo

**Files:** Create `js/content-rules.js`, `tests/content-rules.test.js`. Modify `js/content.js`, `tests/content.test.js`, `tests/review-fixes.test.js`, `tools/check-publish.js`.

**Interfaces:**
- Produces: `validateContent(content) -> string[]` (problemas legíveis em PT, vazio = ok); `coverPaths(content) -> string[]` (caminhos de capa e ilustração, sem repetição).
- Consumes: `sameShape`, `visible` (v1).

- [ ] **Step 1: Testes que falham** (`tests/content-rules.test.js`, fixtures no próprio teste, derivadas de uma cópia profunda de `CONTENT`):
  - `validateContent(CONTENT)` → `[]` (depois das mudanças do Step 3)
  - PT e EN com estrutura diferente → contém problema com o caminho
  - projeto com `title: ''` → problema; dois projetos com o mesmo `id` → problema
  - `repoUrl: 'http://x'` e link de contato `url: 'ftp://x'` visível → problema; `url: ''` em item pendente → ok
  - texto `'[N]'` fora de pendente → problema; dentro de pendente → ok
  - `theme.dark` sem uma das `THEME_KEYS` → problema
  - `coverPaths(CONTENT)` contém `assets/img/caderninho/hoje.png` e o caminho da ilustração
- [ ] **Step 2:** `npm test` → FAIL (módulo inexistente).
- [ ] **Step 3:** Implementar `content-rules.js`. Em `content.js`: Inglês vira visível `Inglês (intermediário)` / `English (intermediate)`; tópico pendente da Câmara vira `Atendi [N] vereadores nas sessões semanais, toda segunda-feira.` / `Supported [N] council members at the weekly Monday sessions.` (continua `pending`); `hero.illustration` → `{ src: 'assets/img/illustration.svg', alt: (PT/EN da v1), placeholder: false }`; novo `CONTENT.theme = { dark: {...}, light: {...} }` com as chaves `bg, text, strong, muted, glass, glassStrong, glassBorder, glassHighlight, shadow, blobA, blobB, blobC, btnBg, btnText, blur` e os valores da spec §5.3 (`blur: '22px'` nos dois).
- [ ] **Step 4:** Trocar retratos por regras: `content.test.js` passa a testar `validateContent(CONTENT)` vazio, capas existentes via `fs.existsSync` sobre `coverPaths`, e mantém o teste de `findPending`. Remover de `content.test.js` e `review-fixes.test.js` os testes de texto exato da apresentação, ordem dos destaques, `repoUrl: null` por id, contagem de tópicos, frases do Worklog/Quem Saiu? (manter os testes de `index.html`, CSS e aria-label). `check-publish.js` também roda `validateContent`.
- [ ] **Step 5:** `npm test` → PASS; `npm run check` → sai com 1 listando só contatos, Figma e o tópico `[N]`.
- [ ] **Step 6:** Commit `feat: regras permanentes do conteúdo e conteúdo da v2`.

### Task 2: Temas

**Files:** Create `js/theme.js`, `tests/theme.test.js`.

**Interfaces:**
- Produces: `THEME_KEYS: string[]` (as 15 chaves da Task 1); `initialTheme(saved: string|null, prefersLight: boolean) -> 'dark'|'light'`; `readSavedTheme(storage) -> 'dark'|'light'|null`; `saveTheme(storage, theme) -> void`; `themeToCss(theme) -> string` gerando `[data-theme="dark"]{--bg:…;--text:…;…}[data-theme="light"]{…}` com o mapeamento camelCase → `--kebab` (`glassStrong` → `--glass-strong`, `blobA` → `--blob-a`, `btnBg` → `--btn-bg`, `blur` → `--blur`).

- [ ] **Step 1: Testes que falham:** `initialTheme(null, true) === 'light'`; `initialTheme(null, false) === 'dark'`; `initialTheme('dark', true) === 'dark'`; `initialTheme('xx', true) === 'light'`; `readSavedTheme` com `getItem` que lança → `null`; `saveTheme` com `setItem` que lança não lança; `themeToCss(CONTENT.theme)` contém `[data-theme="dark"]{` e `--glass-strong:rgba(255,255,255,.07)` e `--bg:#eceef2`; valor com `;` ou `}` é rejeitado (`themeToCss` lança `Error`) para o editor não gerar CSS quebrado.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar `js/theme.js`; incluir `THEME_KEYS` também na validação de `content-rules.js` (substituir a lista local).
- [ ] **Step 4:** `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: temas claro e escuro`.

### Task 3: Texto da digitação

**Files:** Create `js/hero-typing.js`, `tests/hero-typing.test.js`.

**Interfaces:** Produces `segments(str) -> { text: string, bold: boolean }[]` (divide por `**`, descarta trechos vazios, `**` solto sem par vira texto normal, igual ao `richText`).

- [ ] **Step 1: Testes que falham:** `segments('a **b** c')` deep-equals `[{text:'a ',bold:false},{text:'b',bold:true},{text:' c',bold:false}]`; `segments('**x**')` → `[{text:'x',bold:true}]`; `segments('a ** b')` → um trecho não negrito `'a ** b'`; `segments('')` → `[]`; a concatenação dos `text` de `segments(p)` é igual ao texto de `p` sem os `**` de pares válidos, para os dois parágrafos de PT e EN do `CONTENT`.
- [ ] **Step 2:** `npm test` → FAIL. **Step 3:** implementar. **Step 4:** `npm test` → PASS. **Step 5:** Commit `feat: divisão do texto para a digitação`.

### Task 4: Cards em banner (P-B)

**Files:** Modify `js/render.js`, `tests/render.test.js`.

**Interfaces:** `renderProjectCards(projects, ui)` passa a adicionar a classe `project-card--banner` ao **primeiro** card e ao **último** quando, descontado o primeiro, sobra quantidade ímpar. Resto da assinatura igual.

- [ ] **Step 1: Testes que falham** (contar `project-card--banner` e verificar quais `data-project-id` o têm): 1 projeto → só ele; 2 → só o 1º; 3 → só o 1º; 4 → 1º e 4º; 16 → 1º e 16º; 0 → nenhum card e nenhum erro.
- [ ] **Step 2:** FAIL. **Step 3:** implementar. **Step 4:** PASS. **Step 5:** Commit `feat: projetos em banner sem espaço sobrando`.

### Task 5: Redesign da página

**Files:** Modify `index.html`, `css/tokens.css`, `css/styles.css`, `js/main.js`. Create `assets/img/illustration.svg` (cópia de referência do SVG; o `index.html` usa a versão inline). Remove `assets/img/illustration-placeholder.svg`.

**Interfaces:** Consumes `initialTheme/readSavedTheme/saveTheme/themeToCss` (Task 2), `segments` (Task 3), banner (Task 4), tudo da v1. `main.js` injeta `<style id="theme-vars">` com `themeToCss(CONTENT.theme)`; com `?preview=1` na URL, aceita `message` `{ type: 'portfolio-content', content }` vindo de `window.parent` (mesma origem ou `file:`), troca o conteúdo e re-renderiza **sem** re-animar a digitação.

- [ ] **Step 1:** `index.html`: barra do topo de vidro (nome `sandrine.vitorino`, segmentado `PT | EN` com polegar, botão de tema), comentários `// portfolio.java` e `// skills` … `// contact`, card de vidro da apresentação com saudação + cursor, 1º parágrafo, 2º parágrafo (reservado), botões, ilustração SVG inline da `2c-previa-v2.html` (usa `currentColor` e `var(--ill-fill)`), fundo com três manchas, `<dialog>` com botão de fechar redondo. Manter o seletor de idioma também dentro do `<dialog>` (correção da v1).
- [ ] **Step 2:** `tokens.css` + `styles.css` portados da `2c-previa-v2.html` e da `4-espacos-sobrando.html` (P-B com `.project-card--banner`; S-A com `flex: 1 1 160px`, 130px no celular), fallback `@supports not (backdrop-filter: blur(1px))` com fundo sólido, `prefers-reduced-motion`.
- [ ] **Step 3:** `main.js`: tema inicial por `initialTheme(readSavedTheme(storage), matchMedia('(prefers-color-scheme: light)').matches)`, botão alterna e salva; opção E exatamente como `2c-previa-v2.html` (500 ms, 55–100 ms/letra, cursor no fim do 1º parágrafo 1400 ms, desce, 24–46 ms/letra), espaço do 2º parágrafo reservado, `aria-hidden` nas letras animadas + texto completo para leitor de tela, troca de idioma durante a digitação conclui no novo idioma; pílula deslizante das abas e polegar do idioma (recalcular em `resize` e após `document.fonts.ready`); troca de painel com animação; revelar ao rolar com `IntersectionObserver` (uma vez); detalhe com animação de entrada/saída (Esc e clique fora usam a saída); prévia do editor por `postMessage`.
- [ ] **Step 4: Verificar no navegador** (servidor `portfolio` do `.claude/launch.json`) comparando com `2c-previa-v2.html`: claro e escuro; digitação com cursor descendo; trocar idioma no meio da digitação (Review Focus 1); P-B e S-A em todas as abas; detalhe abre/fecha animado e troca de idioma dentro dele; larguras 320, 360, 768, 1024, 1440 sem rolagem horizontal (Review Focus 5); console sem erros; `npm test` → PASS.
- [ ] **Step 5:** Commit `feat: redesign v2 com vidro, temas e motion` (inclui `assets/fonts/hermit/` com `OFL.txt`).

### Task 6: Serialização e validação do editor

**Files:** Create `js/content-serialize.js`, `tests/content-serialize.test.js`.

**Interfaces:** Produces `serializeContent(content) -> string`: o arquivo `js/content.js` completo, com cabeçalho de comentário (as regras de edição da v1 em PT), o objeto como literal JSON indentado com 2 espaços (strings via `JSON.stringify`, `<` trocado por `<`), e o mesmo rodapé de exportação dupla da v1. **Não** reproduz as funções auxiliares da v1 (`studies()`, `skills()`): o arquivo gerado é dado puro.

- [ ] **Step 1: Testes que falham:** escrever `serializeContent(CONTENT)` num arquivo temporário (`os.tmpdir()`), `require` → `deepStrictEqual` com `CONTENT`; o mesmo para uma cópia com título `'Aspas " \' barra \\ quebra\nlinha </script> 🚀 ação'` (Review Focus 2); a saída não contém `</script`; `validateContent` do resultado carregado → `[]`.
- [ ] **Step 2:** FAIL. **Step 3:** implementar. **Step 4:** PASS.
- [ ] **Step 5:** Commit `feat: serialização do conteúdo para o editor`.

### Task 7: Editor visual

**Files:** Create `editar.html`, `editor/editor.js`, `editor/editor.css`.

**Interfaces:** Consumes `validateContent`, `coverPaths`, `serializeContent`, `checkPublish` lógico (reimplementado via `findPending` + `validateContent`, sem `require`), `icon` e a lista de nomes de ícones (exportar `ICON_NAMES` de `js/icons.js` — adicionar teste em `tests/render.test.js`: `ICON_NAMES` inclui `java` e `folder`).

- [ ] **Step 1:** `editar.html` com `<meta name="robots" content="noindex">`, layout em duas colunas (campos | prévia `<iframe src="index.html?preview=1">`), no visual de vidro da v2, Hermit nos títulos.
- [ ] **Step 2:** `editor.js`: carrega `window.PORTFOLIO_CONTENT` (cópia profunda); seções da spec §8.2 (Apresentação PT|EN com dica de `**negrito**`; Skills por aba com adicionar/remover/↑↓/ícone por galeria/pendente; Projetos com todos os campos; Experiência; Formação; Contato; Tema escuro/claro com `<input type="color">` para cores sólidas, controles para opacidades do vidro e `blur`, botão "restaurar padrão"; "Avançado" com textos `ui`). Item novo é criado nos dois idiomas. Toda mudança envia `postMessage` à prévia (com atraso de 150 ms).
- [ ] **Step 3:** Barra de status: problemas de `validateContent` (clicáveis, rolam até o campo) e pendências de publicação. **Salvar** desabilitado com problemas. Salvar: `showDirectoryPicker` (lembrar o handle na sessão) → pasta `js` → `content.js` ← `serializeContent`; confere capas com o handle (aviso se faltar); sem a API, baixa `content.js` com instrução de onde colocar.
- [ ] **Step 4: Verificar no navegador:** editar o "sobre" e ver a prévia mudar; adicionar uma skill (aparece nos dois idiomas, S-A sem buraco); adicionar e remover projeto (P-B se reorganiza); trocar uma cor do tema; deixar um título vazio → Salvar bloqueado com o problema listado; salvar numa cópia da pasta e rodar `npm test` nela → PASS.
- [ ] **Step 5:** Commit `feat: editor visual do portfólio`.

### Task 8: Publicação e README

**Files:** Create `.github/workflows/deploy.yml`. Modify `README.md`, `.gitignore`.

- [ ] **Step 1:** `deploy.yml`: em `push` para `main` e manual; `actions/checkout@v4`, `actions/setup-node@v4` (Node 20), `npm test`, `npm run check`, monta `_site/` só com `index.html`, `css/`, `js/`, `assets/` (sem `editar.html`, `editor/`, `docs/`, `tests/`, `tools/`), `actions/upload-pages-artifact@v3`, `actions/deploy-pages@v4`, permissões `pages: write`, `id-token: write`.
- [ ] **Step 2:** README: seções novas "Editar sem código" (abrir `editar.html`, salvar) e "Publicar" (GitHub → pasta `js/` → Upload files → Commit; o site atualiza em ~2 min; e-mail se os testes falharem), com o passo a passo da configuração inicial do GitHub Pages (criar repositório público `sandrivitorino.github.io`, *Settings → Pages → Source: GitHub Actions*). Atualizar mapa de arquivos e "Decisões".
- [ ] **Step 3:** `git checkout main && git merge --no-ff feat/portfolio-v2` (o branch `feat/portfolio-v2` sai de `feat/portfolio`, então leva a v1 junto). `npm test` → PASS. Observação: `npm run check` continua falhando até Sandrine preencher os contatos — é isso que impede o site de ir ao ar incompleto.
- [ ] **Step 4:** Commit `docs: editar e publicar`. **Parar** e guiar Sandrine: criar o repositório vazio, adicionar o remote e enviar (`git push -u origin main`) com a autorização dela.
