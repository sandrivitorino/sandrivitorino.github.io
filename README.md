# Portfólio — Sandrine Vitorino

Site pessoal de uma página, no estilo do Notion em modo escuro, em português e inglês. Feito com **HTML, CSS e JavaScript puros**: sem framework, sem dependências e sem passo de build.

## Como abrir

Dê dois cliques no `index.html`. Também funciona com qualquer servidor estático (por exemplo, a extensão Live Server do VS Code, ou `python -m http.server`).

## Como rodar os testes

Precisa do Node 20 ou mais recente.

```bash
npm test        # roda todos os testes (node:test, sem instalar nada)
npm run check   # diz se o conteúdo já pode ir ao ar
```

## Mapa dos arquivos

| Arquivo | O que faz |
|---|---|
| `index.html` | Esqueleto da página: as seções vazias que o JavaScript preenche. |
| `css/tokens.css` | Cores, fontes e medidas (a "paleta" do Notion escuro). |
| `css/styles.css` | Layout, componentes (abas, cards, etiquetas, janela de detalhe) e versão para celular. |
| `js/content.js` | **Todo o texto do site**, em `pt` e `en`. É o único arquivo que você edita no dia a dia. |
| `js/text.js` | `escapeHtml` (deixa qualquer texto seguro dentro do HTML) e `richText` (transforma `**negrito**`). |
| `js/i18n.js` | Escolhe o idioma: o que a pessoa escolheu antes, senão o do navegador, senão português. |
| `js/content-helpers.js` | Esconde itens pendentes, decide o que entra em cada aba e compara PT com EN. |
| `js/icons.js` | Ícones em SVG desenhados no estilo do Notion. |
| `js/render.js` | Transforma o conteúdo em HTML, uma função por seção. |
| `js/main.js` | Monta a página e liga os cliques: abas, botão PT/EN e janela de detalhe do projeto. |
| `tools/check-publish.js` | Lista o que ainda falta antes de publicar. |
| `tests/` | Testes de cada parte acima. |

## Decisões (e por quê)

- **Scripts clássicos, não ES modules.** Navegadores bloqueiam `import` quando o arquivo é aberto direto do disco (`file://`). Com scripts clássicos, o site abre com dois cliques. Cada arquivo termina com um trecho que o exporta para o Node (testes) ou para `window.Portfolio` (navegador).
- **Conteúdo separado do layout.** Todo o texto está em `content.js`. Adicionar um projeto não mexe em HTML nem em CSS.
- **Renderização em texto.** As funções de `render.js` devolvem strings de HTML. Dá para testar no Node sem navegador, e todo texto passa por `escapeHtml`, então um `<` ou `&` no conteúdo nunca quebra a página.
- **Nada provisório vai ao ar.** Itens com `pending: true` não aparecem, e `npm run check` impede a publicação enquanto existir algum.
- **Acessível.** As abas seguem o padrão de abas acessíveis (setas ← →, Home, End), os cards são botões de verdade, a janela de detalhe usa `<dialog>` (fecha com Esc) e o idioma atualiza o `<html lang>`.

## Como adicionar um projeto

1. Em `js/content.js`, copie um projeto existente dentro de `pt.projects` e edite os campos.
2. Faça o mesmo em `en.projects`, **na mesma posição**.
3. Rode `npm test`. Se esquecer um dos idiomas, o teste "PT e EN têm a mesma estrutura" aponta onde.

Campos importantes: `featured: true` coloca o projeto em Destaques; `kind: 'study'` manda para Estudos; `repoUrl: null` esconde o botão de código (use só para repositório público); `cover: null` mostra uma capa com ícone e título.

## Como liberar um item pendente

Procure `pending: true` em `content.js`, complete o dado (por exemplo, a URL do LinkedIn) e apague o `pending: true`. Faça nos dois idiomas.

## Antes de publicar

- [ ] `npm test` passando.
- [ ] `npm run check` dizendo "Pronto para publicar".
- [ ] Ilustração provisória trocada (e `placeholder: false`).
- [ ] Texto revisado por Sandrine nos dois idiomas.
- [ ] Publicar no GitHub Pages ou Cloudflare Pages (a pasta inteira, sem build).
