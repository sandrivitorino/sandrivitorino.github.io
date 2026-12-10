# Portfólio v2 — redesign visual e editor · Design

Data: 2026-12-10 · Status: aprovado por Sandrine (2026-12-10)
Base: a v1 (branch `feat/portfolio`, spec `2026-12-10-portfolio-design.md`) continua valendo em tudo que este documento não muda: conteúdo, posicionamento, idiomas, regra de `pending`, `npm run check`, sem framework e sem build.

## 1. Intenção e o porquê

A v1 está forte em conteúdo, mas Sandrine quer que o portfólio também seja **bonito, agradável e com cara profissional**, e que ela consiga **mantê-lo sozinha** depois que o plano do Claude acabar (sem IDE obrigatória, sem IA, sem custo).

Duas frentes:
1. **Redesign visual:** fonte Hermit, clima de código sem cores, Liquid Glass, modo claro/escuro, motion suave estilo Apple, digitação na apresentação, seções aparecendo ao rolar, totalmente responsivo, ilustração nova.
2. **Editor visual (`editar.html`):** Sandrine edita o básico com campos e cliques no navegador e publica arrastando um arquivo no site do GitHub.

## 2. Objetivos, não-objetivos, anti-objetivos

**Objetivos**
- Visual aprovado nas demonstrações `.superpowers/brainstorm/2b-escuro.html` (layout, vidro, motion, modo escuro) e `3c-primeiro-fixo.html` (opção E da apresentação). Essas páginas são a referência visual; o construtor as abre e reproduz.
- Funcionar e ficar bonito de 320px a 1920px.
- Sandrine consegue, sem código: trocar o "sobre", adicionar/remover/editar skills, projetos, cursos, experiência e links, trocar ícones e cores/sombras do tema, e publicar.

**Não-objetivos**
- Login, servidor, banco de dados, edição pelo celular.
- Editor que cria **novos tipos de seção** ou muda o layout. "Adicionar elemento" = adicionar itens nas seções que já existem.
- Cores de sintaxe (azul/âmbar/verde/rosa): testadas e **rejeitadas** por Sandrine.

**Anti-objetivos**
- Motion exagerado, lento ou que atrapalhe a leitura; qualquer animação que faça o texto "pular" de lugar (layout shift).
- Digitação que obrigue o visitante a esperar para clicar ou para ler o 1º parágrafo.
- Vidro ilegível (texto sem contraste sobre fundo colorido).
- Editor que salve um arquivo quebrado e derrube o site.
- Tudo o que a v1 já proibia (restos de template, fatos inventados, links para 404, itens pendentes no ar).

## 3. Restrições

- Mantidas da v1: HTML/CSS/JS puros, scripts clássicos, abre por duplo clique (`file://`), todo texto em `content.js`, testes com `node --test`, PT/EN com `sameShape`.
- Fonte Hermit: licença SIL OFL 1.1, já em `assets/fonts/hermit/` (Regular, Bold, Light, RegularItalic + `OFL.txt`), usada como OTF sem modificação.
- `prefers-reduced-motion: reduce` desliga toda animação e mostra o texto completo de imediato.
- `backdrop-filter` sem suporte → cards com fundo sólido equivalente (sem vidro, mas legível).
- O plano do Claude de Sandrine acaba em poucos dias: a construção é ordenada por valor (§10) para que cada etapa já deixe o site publicável.

## 4. Abordagens consideradas

**Construção do redesign**
| | Abordagem | Prós | Contras |
|---|---|---|---|
| **A** | **Evoluir o código da v1** | Sandrine já entende; testes e `content.js` reaproveitados; editor encaixa direto | Exige refatorar CSS e `main.js` |
| B | Reescrever com framework (React/Astro) | Componentes, ecossistema | Sandrine não mantém sozinha; build obrigatório; joga fora a v1 |

**Escolhida: A** (decisão do Claude, sem objeção): é a única que respeita "manter sozinha, sem IDE nem IA".

**Edição** (escolhida por Sandrine)
| | Abordagem | Prós | Contras |
|---|---|---|---|
| A | Editar arquivos com o README | Zero trabalho extra | Código à mão; uma vírgula quebra o site |
| **B** | **`editar.html` local, sem login** | Campos e cliques, prévia ao vivo, sem risco de segurança, diferencial em entrevista | Mais trabalho; só no computador |
| C | CMS com login (GitHub/Supabase) | Edita de qualquer lugar | Login, permissões, manutenção, superfície de ataque; exagero para poucas edições por ano |

## 5. Decisões visuais (aprovadas nas demonstrações)

### 5.1 Tipografia (versão "B" da demonstração 1b)
- **Hermit** em: título da página, títulos de seção, comentários `// …`, saudação, **destaques** (`**negrito**` do conteúdo), abas, etiquetas, cards de skill, títulos de projeto, botões, títulos de formação, nome na barra do topo.
- **Fonte de sistema** (`ui-sans-serif, -apple-system, "Segoe UI", Inter, Helvetica, Arial, sans-serif`) em: parágrafos, resumos, tópicos, descrições.
- Destaques: Hermit 700 na cor `--strong`. **Sem cores de sintaxe.**

### 5.2 Clima de código
- Comentário `// portfolio.java` acima do título; `// skills`, `// projects`, `// experience`, `// education`, `// contact` acima de cada seção (iguais em PT e EN); `// ` antes dos subtítulos do detalhe do projeto.
- Cursor em bloco piscando na apresentação.

### 5.3 Temas
- Padrão: o do sistema (`prefers-color-scheme`); escolha salva em `localStorage` (`portfolio-theme`). Botão no topo alterna com transição de 0,5 s.
- Tokens (valores das demonstrações; passam a ser editáveis, §8):

| Token | Escuro (aprovado, 2b) | Claro |
|---|---|---|
| `--bg` | `#050506` | `#eceef2` |
| `--text` | `rgba(255,255,255,.74)` | `rgba(20,22,26,.78)` |
| `--strong` | `#f3f4f6` | `#121316` |
| `--muted` | `rgba(255,255,255,.42)` | `rgba(20,22,26,.5)` |
| `--glass` | `rgba(255,255,255,.035)` | `rgba(255,255,255,.45)` |
| `--glass-strong` | `rgba(255,255,255,.07)` | `rgba(255,255,255,.7)` |
| `--glass-border` | `rgba(255,255,255,.09)` | `rgba(255,255,255,.75)` |
| `--glass-highlight` | `rgba(255,255,255,.14)` | `rgba(255,255,255,.95)` |
| `--shadow` | `0 10px 40px rgba(0,0,0,.6)` | `0 10px 40px rgba(40,50,70,.12)` |
| manchas a/b/c | `rgba(70,90,130,.16)` / `rgba(60,110,100,.11)` / `rgba(100,85,130,.11)` | `rgba(140,165,210,.45)` / `rgba(140,200,190,.38)` / `rgba(185,170,215,.38)` |
| botão primário | fundo `#f3f4f6`, texto `#050506` | fundo `#121316`, texto `#f3f4f6` |

### 5.4 Liquid Glass
- Vidro: `--glass` + `backdrop-filter: blur(22px) saturate(170%)` + borda `--glass-border` + `inset 0 1px 0 --glass-highlight` + `--shadow`; cantos 18px (12px em elementos pequenos, 999px em pílulas).
- Fundo: três manchas desfocadas (`filter: blur(80px)`) que se movem devagar (26–34 s, alternando).
- Elementos de vidro: barra do topo, card da apresentação, abas, cards de skill, cards de projeto, experiência, formação, contato, janela de detalhe.

### 5.5 Barra do topo
Pílula de vidro flutuante, centralizada, fixa: nome `sandrine.vitorino` (some abaixo de 720px), seletor `PT | EN` segmentado com "polegar" deslizante, botão de tema (sol). Deve caber em 320px.

### 5.6 Apresentação — opção E (aprovada)
- **1º parágrafo e botões: estáticos**, visíveis desde o primeiro quadro.
- **Saudação** digitada após 500 ms, 55–100 ms por letra, cursor fixo enquanto digita e piscando depois.
- **Cursor avisa que vem mais (pedido de Sandrine):** terminada a saudação, o cursor vai para o **fim do 1º parágrafo** e pisca ali por ≈1,4 s, como alguém que vai continuar escrevendo. Depois **desce para a linha de baixo** e escreve o **2º parágrafo**, 24–46 ms por letra (≈6 s); negritos já saem em Hermit enquanto são escritos. No fim, o cursor fica piscando no fim do 2º parágrafo.
- **Sem layout shift**: o espaço do 2º parágrafo é reservado desde o início (o texto completo ocupa o lugar, invisível, e vai sendo revelado).
- **Leitor de tela** recebe o texto completo de imediato; as letras animadas ficam `aria-hidden`.
- Trocar o idioma durante a digitação → texto completo no novo idioma, sem animar de novo.
- `prefers-reduced-motion` → tudo completo de imediato.

### 5.7 Motion (estilo Apple, discreto)
Curvas: `--ease: cubic-bezier(.2,.8,.2,1)`; `--ease-spring: cubic-bezier(.34,1.36,.64,1)`.
- Abas: pílula de vidro desliza até a aba ativa (0,5 s, spring); painel troca com fade + subida de 8px (0,5 s).
- Cards de projeto: hover sobe 4px e reforça a sombra; clique encolhe para 0,985; capa dá zoom de 1,04 no hover.
- Cards de skill: hover sobe 2px.
- Botões: hover sobe 2px; clique 0,96.
- Janela de detalhe: entra subindo 24px com escala 0,97 → 1 (0,5 s, spring), fundo desfocado; sai em 0,25 s. Esc e clique fora fecham com a mesma animação.
- Seções: aparecem ao entrar na tela (fade + subida de 18px, 0,8 s), uma vez só.
- Tema: cores transitam em 0,5 s; ícone do sol gira.
- Seletor de idioma: polegar desliza (spring).

### 5.7b Sem espaços sobrando (escolhido por Sandrine, demonstração `4-espacos-sobrando.html`)
- **Projetos — P-B:** em grade de 2 colunas, o **primeiro** projeto da aba vira **banner** horizontal ocupando a linha inteira (capa à esquerda, ~46%, altura mínima 240px; texto à direita). Os demais ficam em pares; se sobrar **um sozinho no fim**, ele também vira banner. Vale para todas as abas (Destaques, Todos, Estudos). No celular (≤560px), tudo vira uma coluna de cards verticais.
- **Skills — S-A:** cards em linhas que se esticam (`flex-wrap`, base ~160px, `flex-grow`), então a última linha cresce até a borda e nunca deixa buraco. No celular, base ~130px.
- A regra é automática: adicionar ou remover itens pelo editor nunca deixa espaço vazio.

### 5.8 Ilustração
SVG inline em traço (da demonstração 2): pessoa com cabelo, óculos e um laptop com `</>` na tampa. Usa `currentColor` e a cor de fundo do tema, então se adapta ao claro/escuro. Fica em arquivo próprio para ser trocável.

### 5.9 Responsivo
- Quebras: 720px (apresentação empilha, ilustração em cima com 150px, nome some da barra) e 560px (skills em 2 colunas, projetos em 1, formação empilha).
- Verificar em 320, 360, 768, 1024 e 1440px: sem rolagem horizontal; abas roláveis na horizontal se não couberem; janela de detalhe ocupa a tela no celular com margem de 14px.

## 6. Mudanças de conteúdo

- Inglês: deixa de ser pendente → `Inglês (intermediário)` / `English (intermediate)`.
- Câmara: as sessões eram **toda segunda-feira**. O tópico com números vira `Atendi [N] vereadores nas sessões semanais, toda segunda-feira.` / `Supported [N] council members at the weekly Monday sessions.`, ainda `pending` até Sandrine informar o número de vereadores.
- Ilustração: `placeholder: false` (a nova é a escolhida).
- Novo bloco `theme` em `content.js` (§8.2), com os tokens da §5.3.

## 7. Arquitetura (mudanças na v1)

- `css/tokens.css` passa a ter os dois temas; `css/styles.css` ganha vidro, motion e responsivo; o tema ativo vem de `data-theme` no `<html>`.
- `js/main.js`: aplica `CONTENT.theme` como variáveis CSS, controla tema, digitação (opção E), revelar ao rolar, polegar/pílula deslizantes e animação de abrir/fechar o detalhe.
- Lógica nova e testável fica em módulos puros (ex.: tema inicial, divisão do texto em trechos para a digitação, validação do conteúdo), no mesmo padrão duplo Node/navegador da v1.
- `index.html` pode receber o conteúdo por `postMessage` (usado só pela prévia do editor); fora disso usa `content.js`.

## 8. Editor visual (`editar.html`)

### 8.1 Uso
1. Sandrine abre `editar.html` com dois cliques (Chrome/Edge).
2. À esquerda, campos; à direita, **prévia ao vivo** (o `index.html` real num iframe, recebendo o conteúdo editado).
3. **Salvar**: no Chrome/Edge, pede a pasta do portfólio uma vez e grava `js/content.js` direto; em outros navegadores, baixa o arquivo para ela substituir.
4. **Publicar**: no site do GitHub, **entrar na pasta `js/`**, *Add file → Upload files*, arrastar `content.js`, *Commit*. (Enviar fora da pasta `js/` não atualiza o site; o README mostra isso com captura de tela.) A hospedagem atualiza sozinha.

### 8.2 O que dá para editar
- **Apresentação**: saudação e parágrafos (PT/EN), com dica de como usar `**negrito**`.
- **Skills**: por aba; adicionar, remover, reordenar (setas ↑↓), nome e ícone (galeria visual dos ícones de `icons.js`), marcar pendente.
- **Projetos**: adicionar, remover, reordenar; todos os campos do modelo (título, resumo, resultado, etiquetas, destaque sim/não, estudo/projeto, em construção, problema, solução, decisões, tecnologias, link do código, link da demo, capa por caminho de arquivo em `assets/img/`).
- **Experiência, formação, contato**: adicionar, remover, editar, marcar pendente.
- **Tema**: para escuro e claro, seletores de cor e controles deslizantes para fundo, texto, destaque, opacidade do vidro, intensidade do desfoque, sombra e as três manchas. Botão "restaurar padrão".
- **Textos da interface** (`ui`): editáveis numa seção recolhida "avançado".

### 8.3 Regras
- Item novo nasce nos **dois idiomas** (o editor cria o par); campos lado a lado PT | EN.
- Antes de salvar, valida: estrutura PT = EN (`sameShape`), campos obrigatórios preenchidos, URLs começando com `https://`. Problemas aparecem em lista clicável; **não salva arquivo inválido**.
- Mostra o resultado do `checkPublish` ("pronto para publicar" ou o que falta).
- O arquivo gravado é JavaScript válido gerado por serialização (nunca concatenação de texto do usuário) e continua passando nos testes.
- **Regras permanentes x retrato de hoje (decisão do Claude):** os testes da v1 se dividem em dois grupos. *Regras permanentes* ficam num módulo puro `js/content-rules.js`, usado pelos testes **e** pelo editor: estrutura PT = EN; campos obrigatórios preenchidos; URLs com `https://`; nenhum texto provisório (`[N]`, `TODO`, `lorem`) fora de itens `pending`; ids de projeto únicos; arquivo de capa existente (no editor, conferido quando a pasta foi autorizada; sem acesso, vira aviso). Os testes que fixam o conteúdo de hoje (texto exato da apresentação, quais são os destaques, `repoUrl: null` de projetos específicos, número de tópicos, frases do Worklog e do Quem Saiu?) são **removidos ou trocados por versões que testam a regra**, para que Sandrine possa editar à vontade.
- **Rede de segurança no GitHub (decisão do Claude):** uma GitHub Action roda `npm test` e `npm run check` a cada envio; se falhar, o site não é atualizado e o GitHub avisa por e-mail.
- `editar.html` **não** é linkado no site público e tem `<meta name="robots" content="noindex">`. Mesmo se alguém abrir, não consegue alterar o site (ele só grava no computador de quem usa).

## 8b. Repositório e hospedagem (decisão de Sandrine: incluir neste trabalho)

- **GitHub Pages** no repositório público `sandrivitorino.github.io` → site em `https://sandrivitorino.github.io`.
- O Claude prepara: branch `main` com a v1 + v2, workflow de deploy do Pages (só publica se `npm test` e `npm run check` passarem), `.gitignore` sem `.superpowers/`.
- Sandrine faz no navegador o que exige a conta dela: criar o repositório vazio e autorizar o primeiro envio (o Claude guia cada clique). Nada vai ao ar antes de Sandrine aprovar o texto e `npm run check` ficar limpo.

## 9. Deixado para o construtor

- Estrutura interna de arquivos do editor (ex.: `editor/editor.js`, `editor/editor.css`).
- Como reservar o espaço do 2º parágrafo sem layout shift, desde que não pule.
- Detalhes de ícones novos que o editor ofereça.
- README: atualizar com o passo a passo de editar e publicar (com capturas de tela).

## 10. Ordem de construção (por valor)

1. Tema claro/escuro + Liquid Glass + tipografia + barra do topo (o que o recrutador vê primeiro).
2. Apresentação opção E + ilustração nova.
3. Motion (abas, cards, botões, detalhe, revelar ao rolar) + responsivo verificado.
4. Mudanças de conteúdo (§6) e `theme` em `content.js`.
5. Editor visual.
6. README atualizado.

Cada etapa termina com o site funcionando e testes passando.
