# Portfólio — Sandrine Vitorino

Site pessoal de uma página, em português e inglês, com visual **Liquid Glass**, modo claro e escuro, fonte Hermit e movimentos suaves. Feito com **HTML, CSS e JavaScript puros**: sem framework, sem dependências e sem passo de build.

- Site: `https://sandrivitorino.github.io` (depois da configuração inicial, abaixo)
- Para editar: **`editar.html`**, sem escrever código.

---

## 1. Editar sem código (o dia a dia)

Você só precisa do **Chrome ou do Edge** no computador.

1. Abra a pasta do portfólio e dê **dois cliques em `editar.html`**.
2. À esquerda ficam os campos; à direita, a **prévia ao vivo** do site. Tudo o que você muda aparece na hora na prévia.
   - Os botões **PT | EN** e **Escuro | Claro**, acima da prévia, mostram cada versão.
3. O que dá para mudar:
   - **Apresentação**: saudação e os dois parágrafos (PT e EN). Para destacar uma palavra, escreva entre duas estrelas: `**Java e Spring Boot**`.
   - **Skills**: adicionar (**+ Adicionar skill**), remover (**✕**), mudar a ordem (**↑ ↓**) e trocar o ícone (clique no quadradinho do ícone).
   - **Projetos**: todos os campos. O primeiro projeto de cada aba aparece grande, em banner.
   - **Experiência**, **Formação e cursos** e **Contato**.
   - **Cores e sombras** dos modos escuro e claro (a barrinha ao lado de cada cor é a transparência). Errou? **Restaurar padrão**.
   - **Avançado**: textos dos botões e títulos.
4. Item novo já nasce nos dois idiomas: preencha os campos **PT** e **EN**.
5. "**Oculto (pendente)**" esconde um item do site (por exemplo, algo que você ainda vai confirmar).
6. Clique em **Salvar** (canto superior direito).
   - Na primeira vez, o navegador pergunta qual pasta usar: escolha a **pasta do portfólio** (a que tem o `index.html`) e permita editar. O editor grava o arquivo `js/content.js`.
   - Se o navegador não tiver essa opção, o editor **baixa** um `content.js`: coloque-o dentro da pasta **`js`** do portfólio, substituindo o antigo. Se ele chegar com outro nome, como `content (1).js`, **renomeie para `content.js`**: com outro nome, o site não muda.
7. Se algo estiver errado (um título vazio, um link sem `https://`), o editor mostra uma lista em vermelho e **não deixa salvar**. Clique no aviso para ir direto ao campo.

> Fechou o editor sem salvar? Nada muda. O site só muda quando você salva **e** publica.

### Apresentação com ou sem vidro

Em **Cores e sombras**, a opção **"Apresentação dentro do cartão de vidro (como era antes)"** liga e desliga o efeito de vidro só na apresentação, lá no topo. Marque, salve e publique para voltar ao visual antigo. Para quem usa Git, a versão antiga completa também está guardada no marcador `versao-com-vidro`.

### Imagens (capas de projeto)

Coloque a imagem numa pasta dentro de `assets/img/` (por exemplo `assets/img/worklog/tela.png`) e escreva esse caminho no campo **Capa** do projeto, **com o nome exatamente igual**, maiúsculas e minúsculas incluídas (`tela.PNG` é diferente de `tela.png` no site publicado). O editor confere isso ao salvar. Ao publicar, **envie a imagem primeiro** e depois o `content.js` (passo 2.4).

## 2. Publicar (depois de salvar)

O site atualiza sozinho quando o arquivo novo chega ao GitHub.

1. Entre em `https://github.com/sandrivitorino/sandrivitorino.github.io`.
2. Clique na pasta **`js`**. *(Importante: o arquivo precisa ir para dentro da pasta `js`. Se enviar na página inicial do repositório, o site não muda.)*
3. Clique em **Add file → Upload files**.
4. Arraste o arquivo **`content.js`** da pasta `js` do seu computador.
   - Mudou ou adicionou uma imagem? **Envie a imagem antes**, na pasta certa (por exemplo, entre em `assets/img/worklog`, envie e faça o *Commit*), e só depois o `content.js`. Na ordem contrária, o GitHub não encontra a imagem, manda um e-mail de erro e só publica quando a imagem chegar.
5. Em baixo, clique em **Commit changes**.
6. Espere uns 2 minutos e abra o site. Para acompanhar, clique na aba **Actions** do repositório: bolinha verde = publicado.

**Se der errado:** o GitHub roda os testes antes de publicar. Se algo estiver quebrado, a bolinha fica vermelha, você recebe um e-mail, e **o site que está no ar continua igual**. Abra o editor, corrija e envie de novo.

**Itens ocultos bloqueiam a publicação.** Enquanto existir algum item "Oculto (pendente)", o GitHub não publica (é a regra que garante que nada pela metade vá ao ar). O editor avisa isso no topo: "Publicação bloqueada" ou "Pronto para publicar". Complete o item ou remova-o.

## 3. Configuração inicial (uma vez só)

1. No GitHub, crie um repositório **público** chamado exatamente **`sandrivitorino.github.io`** (sem README).
2. Envie esta pasta para ele (o Claude guia esse passo, ou use o GitHub Desktop: *Add existing repository* → *Publish*).
3. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Na aba **Actions**, espere a bolinha verde. O site fica em `https://sandrivitorino.github.io`.

O `editar.html` e a pasta `editor/` **não** são publicados: o site no ar tem só `index.html`, `css/`, `js/` e `assets/`. E mesmo que alguém abra o editor, ele só grava no computador de quem está usando.

---

## Para quem programa

### Como abrir e testar

Dê dois cliques no `index.html`, ou use um servidor estático (`python -m http.server`). Testes precisam do Node 22 ou mais recente:

```bash
npm test        # todos os testes (node:test, sem instalar nada)
npm run check   # regras do conteúdo + itens pendentes: diz se pode ir ao ar
```

### Mapa dos arquivos

| Arquivo | O que faz |
|---|---|
| `index.html` | Esqueleto da página, barra de vidro do topo e o bonequinho (SVG que muda de cor com o tema). |
| `editar.html`, `editor/` | Editor visual: campos, prévia ao vivo, validação e salvamento do `content.js`. |
| `css/tokens.css` | Fonte Hermit, curvas de animação e as cores padrão dos dois temas. |
| `css/styles.css` | Vidro, layout, abas, cards (banner e pares), janela de detalhe, celular e "menos movimento". |
| `js/content.js` | **Todo o texto e as cores do site**, em `pt` e `en`. É o arquivo que o editor grava. |
| `js/content-rules.js` | Regras que todo conteúdo cumpre (PT = EN, campos obrigatórios, links `https://`, nada provisório fora de pendentes, cores válidas). Usado pelos testes, pelo `npm run check` e pelo editor. |
| `js/content-serialize.js` | Gera o texto do `content.js` a partir do conteúdo editado (por serialização, à prova de aspas e quebras de linha). |
| `js/theme.js` | Tema inicial (o salvo, senão o do sistema), memória da escolha e as cores do `content.js` virando CSS. |
| `js/hero-typing.js` | Divide o parágrafo em trechos normais e em negrito para a digitação. |
| `js/text.js`, `js/i18n.js`, `js/content-helpers.js`, `js/icons.js`, `js/render.js` | Texto seguro e `**negrito**`, idioma, pendentes/abas/comparação PT×EN, ícones e HTML de cada seção. |
| `js/main.js` | Monta a página: temas, digitação, abas com pílula deslizante, detalhe animado, revelar ao rolar e a prévia do editor. |
| `tools/check-publish.js` | `npm run check`. |
| `.github/workflows/deploy.yml` | Testa e publica no GitHub Pages. |
| `tests/` | Testes. Usam uma cópia fixa do conteúdo (`tests/fixtures/`), então editar o portfólio nunca quebra um teste; só `content.test.js` confere o conteúdo real, e apenas com as regras permanentes. |

### Decisões (e por quê)

- **Scripts clássicos, não ES modules**: o site abre com dois cliques (`file://`). Cada arquivo exporta para o Node (testes) ou para `window.Portfolio` (navegador).
- **Conteúdo separado do layout**: texto e cores no `content.js`; o editor só mexe nesse arquivo.
- **Apresentação**: o 1º parágrafo e os botões aparecem na hora; a saudação é digitada, o cursor pisca no fim do 1º parágrafo, desce e escreve o 2º. O 2º parágrafo inteiro, invisível, reserva o espaço: nada pula. Leitores de tela recebem o texto completo de imediato.
- **Sem buracos na grade**: o primeiro projeto de cada aba vira banner; se sobrar um sozinho no fim, ele também. Skills em linhas que se esticam até a borda.
- **Movimento com respeito**: com "reduzir movimento" ligado no sistema, nada anima. Sem suporte a desfoque, o vidro vira fundo sólido.
- **Nada provisório vai ao ar**: itens `pending: true` não aparecem, e `npm run check` (que roda antes de publicar) bloqueia enquanto existir algum.
- **Acessível**: abas com setas/Home/End, cards são botões, `<dialog>` fecha com Esc e devolve o foco, `<html lang>` acompanha o idioma.
- **Fonte Hermit**: licença SIL OFL 1.1 (`assets/fonts/hermit/OFL.txt`).
