# Portfólio pessoal — Sandrine Vitorino · Design

Data: 2026-12-10 · Status: aprovado por Sandrine (2026-12-10)

## 1. Intenção e o porquê

Sandrine se forma em Engenharia de Software no fim de 2026. O portfólio existe para:

1. **Conseguir vaga júnior ou trainee**, de preferência em desenvolvimento (Java/Spring é o ponto mais forte).
2. **Abrir portas em outras áreas de TI** por causa do mercado difícil: suporte N2/sustentação, QA, analista de sistemas júnior.
3. **Apresentar Sandrine a potenciais clientes** do SaaS para comércios que está construindo. O portfólio *não* vende o SaaS; quando o produto existir, o card dele aponta para a página do produto.

Posicionamento (decisão estratégica): **"Crio sistemas que resolvem problemas reais de pequenos comércios."** A prova é o Caderninho, em uso real no açougue da família. Essa frase serve ao recrutador e ao comerciante ao mesmo tempo. O detalhe técnico fica um clique abaixo.

## 2. Objetivos, não-objetivos, anti-objetivos

**Objetivos**
- Visual fiel à referência (template "Portfolio" do Notion, modo escuro), sem os defeitos dela.
- Uma página só, em PT e EN, com botão para alternar.
- O próprio site é um projeto do GitHub, com código limpo e README, que Sandrine entende e mantém.
- Recrutador entende em 30 segundos quem é, o que faz e onde clicar.

**Não-objetivos**
- Página separada para clientes, blog, CMS, painel admin.
- Vender o Delivery SaaS (isso será a página do produto).
- SEO avançado por idioma (rotas `/en`).

**Anti-objetivos (falha mesmo que funcione)**
- Parecer template não editado: botões "+ New", caixas brancas de embed, ícone de carregamento, bloco "How to set up…".
- Link de projeto que leva a 404 ou repositório privado.
- Exagerar ou inventar: cargo, certificado ou número que não seja verdadeiro.
- Código que Sandrine não consiga explicar numa entrevista.

## 3. Restrições

- HTML, CSS e JavaScript puros (sem framework, sem dependências de runtime). Build opcional só se trouxer ganho claro.
- Hospedagem gratuita: GitHub Pages ou Cloudflare Pages. Domínio próprio opcional, depois.
- Todo o texto (PT e EN) num único arquivo de conteúdo; adicionar projeto = editar esse arquivo.
- Funciona bem no celular (recrutadores abrem pelo LinkedIn no telefone).
- Acessível: contraste suficiente, navegação por teclado nas abas, `alt` nas imagens, `lang` do documento atualizado na troca de idioma.

## 4. Abordagens consideradas

| | Abordagem | Prós | Contras |
|---|---|---|---|
| A | Montar no Notion | Pronto em uma tarde; visual idêntico | Não prova nada técnico; PT/EN vira duas páginas; endereço `notion.site`; restos de embed |
| **B** | **Site próprio HTML/CSS/JS recriando a estética Notion** | Vira projeto no GitHub; PT/EN de verdade; controle total; grátis; usa o que Sandrine aprendeu | Mais trabalho que o Notion |
| C | Framework (Astro/Next) com `/en` | SEO um pouco melhor por idioma | Complexidade desproporcional para uma página |

**Escolhida: B** (por Sandrine). Motivo: atende estilo, idiomas e estratégia, e soma um projeto ao GitHub ("este portfólio fui eu que fiz").

## 5. Referência visual (análise)

Estrutura da referência, de cima para baixo: título "Portfolio" grande; apresentação em duas colunas (texto com palavras-chave em negrito à esquerda, ilustração em traço P&B de pessoa com notebook à direita); botão preto "Book a call"; **Skills** com abas e grade de 3 colunas de cartões pequenos (ícone + nome); **Projects** com abas (Featured / All Projects) e cards com capa, ícone de pasta, título, descrição de uma linha e etiqueta; **Let's Work Together** com texto curto e formulário embutido.

Tokens aproximados (o construtor afina olhando a referência):
- Fundo `#191919`; cartões `#252525`; borda/divisória `#2F2F2F`; hover de cartão `#2C2C2C`.
- Texto principal `rgba(255,255,255,0.81)` (≈ `#D4D4D4`); texto secundário `rgba(255,255,255,0.46)`.
- Etiquetas: fundo `rgba(255,255,255,0.09)`, texto claro, cantos 3px.
- Fonte: pilha de sistema estilo Notion — `ui-sans-serif, -apple-system, "Segoe UI", Inter, Helvetica, Arial, sans-serif`.
- Escala: título da página ~40px/700; H2 de seção ~24px/600; corpo ~16px/1.5; cards ~14px.
- Coluna de conteúdo centralizada, ~708px de largura (padrão Notion), muito espaço vertical entre seções.
- Sem cor de destaque: hierarquia só por tamanho, peso e opacidade.
- Abas: texto + ícone pequeno, aba ativa com sublinhado claro de 2px; linha divisória fina abaixo.
- Cantos dos cartões ~4px; nada de sombras fortes.

Correções em relação à referência: remover "+ New", caixa branca do botão, spinner e bloco de instruções. O "Edited just now" do canto superior direito dá lugar ao seletor `PT | EN`.

## 6. Conteúdo da página (ordem)

1. **Topo**: seletor `PT | EN` no canto superior direito, discreto.
2. **Título**: "Portfólio" / "Portfolio".
3. **Apresentação** (duas colunas no desktop, empilhadas no celular):
   - "Olá, eu sou Sandrine." + 2 parágrafos curtos com negritos: estudante de Engenharia de Software (formatura dez/2026), cria sistemas para pequenos comércios, Java/Spring, caso real do Caderninho.
   - Botões: **Ver projetos** (rola até Projetos) e **Fale comigo** (rola até Contato).
   - À direita: ilustração em traço P&B no estilo da referência (ver §8, pendente).
4. **Skills** com abas:
   - *Back-end*: Java, Spring Boot, JPA/Hibernate, PostgreSQL, MongoDB, Flyway, JUnit.
   - *Front-end*: HTML, CSS, JavaScript, Thymeleaf, PWA.
   - *Ferramentas*: Git/GitHub, Docker, IntelliJ, VS Code, Postman, Figma (se aplicável), Photoshop, Canva, CapCut.
   - *Idiomas*: Português (nativo), Inglês (nível a confirmar).
   Cada cartão: ícone + nome. Sem barras de "porcentagem de habilidade".
5. **Projetos** com abas:
   - *Destaques*: Caderninho, Worklog, Delivery SaaS (etiqueta "em construção"). Quem Saiu? fica só em *Todos* (decisão de Sandrine: não conversa com o posicionamento de pequenos comércios).
   - *Todos*: os destaques + estudos.
   - *Estudos*: repositórios do curso Java (chess-system-java, workshop-springboot4-jpa, workshopmongo, demo-dao-jdbc, JavaEE-JPA-Hibernate etc.).
   Card: capa (captura de tela real ou ícone), título, uma linha de descrição em linguagem de negócio, **uma linha de resultado** (ex.: "Em uso diário no açougue da família"), etiquetas de stack. Clique abre um painel/modal estilo página do Notion com: problema, solução, decisões técnicas, stack, links (GitHub, demo). Esse é o "ver detalhes técnicos" para o recrutador.
6. **Experiência**: Câmara Municipal, 2025 (1 ano), Assistente de Comunicação com atuação em suporte técnico e operação do sistema legislativo. Bullets já redigidos na conversa (operação do painel de votação, suporte ao vivo aos vereadores, ponte com o fornecedor, relatório por sessão, suporte de TI ao gabinete, redes sociais/artes). Números de vereadores e sessões: espaço reservado até confirmação.
7. **Formação e cursos**:
   - Bacharelado em Engenharia de Software — instituição a confirmar, conclusão dez/2026.
   - Java Completo — Nélio Alves (Udemy): concluído.
   - Curso de Front-end — Gustavo Guanabara (Curso em Vídeo, YouTube), 2022–2023: HTML, CSS, JavaScript.
   - Google UX Design (Coursera): "cursado; certificado não emitido".
8. **Vamos conversar**: texto curto + links (e-mail, LinkedIn, GitHub, WhatsApp). Sem formulário embutido.
9. **Rodapé** discreto: "Feito por Sandrine com HTML, CSS e JS · código no GitHub".

## 7. Idiomas

- Português é o padrão. Se o navegador estiver em inglês e não houver escolha salva, abre em inglês.
- A escolha fica salva (`localStorage`) e atualiza `<html lang>`.
- O inglês é escrito, não traduzido ao pé da letra (ex.: "fiado" → "store credit").
- Todo texto vem do arquivo de conteúdo; nenhuma string fixa no HTML além do esqueleto.

## 8. Fatos, conteúdo e decisões complementares

**Quem constrói e quem escreve (decisão do Claude):** o Claude constrói o site e redige todos os textos em PT e EN **a partir de fatos verificáveis**: READMEs dos repositórios (Caderninho, Worklog, Delivery SaaS, Quem Saiu?) e o que Sandrine contou. Sandrine revisa e aprova o texto antes da publicação. Nada é inventado. Sandrine conhece HTML/CSS/JS do curso do Guanabara; por isso o código fica simples: um `content.js` com um objeto `{ pt, en }` (sem `fetch`, funciona até abrindo o arquivo direto), sem passo de build, e um README que explica cada parte para ela conseguir defender numa entrevista.

**Links (GitHub `sandrivitorino`):**
- Públicos hoje: `caderninho-app`, os repositórios de estudo (`chess-system-java`, `workshop-springboot4-jpa`, `workshopmongo`, `demo-dao-jdbc`, `JavaEE-JPA-Hibernate`, `banco-de-dados-JDBC`, `generics-set-map`, `programacaoFuncional-expressoesLambda`, `heranca-polimorfismo`, `interfaces`, `tratamento-de-excecoes`, `trabalhando-com-arquivos`).
- **Não públicos hoje:** `worklog` e `delivery-saas`. `quem-saiu` não aparece no GitHub. Um card só mostra botão de código para repositório público; o resto fica sem link (ver pendências).

**Capturas de tela:** o Caderninho já tem capturas com **dados fictícios** em `docs/imagens/` (hoje, cliente, clientes, extrato). Para os outros projetos, o construtor gera capturas com dados de demonstração. Nunca dados reais de clientes.

**Fatos não confirmados (decisão do Claude):** cada item do conteúdo pode ter `pending: true`; itens pendentes **não aparecem** na página. Nenhum espaço reservado vai ao ar.

**Experiência — texto aprovado na conversa (base para PT; EN escrito a partir dele):**
> Câmara Municipal de [cidade] · 2025 (1 ano) · Assistente de Comunicação — com atuação em suporte técnico e operação do sistema legislativo
> - Operei o sistema de votação eletrônica e o painel do plenário nas sessões semanais: abertura de sessões e votações, controle do tempo de fala e monitoramento de áudio.
> - Prestei suporte técnico ao vivo aos vereadores durante as sessões (tablets, microfones, sistema), resolvendo problemas sem interromper os trabalhos.
> - Fiz a ponte com o fornecedor do sistema: diagnosticava o problema, abria o chamado e executava as correções orientadas.
> - Elaborei o relatório técnico ao fim de cada sessão.
> - Dei suporte de TI ao gabinete da presidência (computadores, impressoras, rede).
> - Cuidei das redes sociais da Câmara e das artes da presidência (Photoshop, Canva, CapCut), além de planilhas e documentos.

## 8b. Pendências (decididas no fim, não bloqueiam a construção)

- **Visibilidade dos repositórios (decisão de Sandrine):** por enquanto Worklog, Delivery SaaS e Quem Saiu? continuam **privados**; Sandrine vai revisar o código antes de abrir. Até lá, os cards desses projetos mostram descrição, resultado, capturas e stack, **sem botão de código**. O modelo de conteúdo tem um campo `repoUrl` opcional: quando o repositório abrir, basta preenchê-lo. Revisão de código dos projetos fica para o fim.
- **Ilustração:** a construção reserva o espaço da imagem com um componente trocável (foto, ilustração em traço ou nenhuma). Enquanto não houver decisão, usa-se um desenho provisório em traço simples, só para o layout; não vai ao ar.
- **Contatos:** e-mail, LinkedIn, GitHub e WhatsApp entram no conteúdo com `pending: true` até Sandrine confirmar quais aparecem.
- **Fatos:** cidade da Câmara, instituição, nível de inglês, números da Câmara e Figma ficam `pending: true` até confirmação.
- **Antes de publicar:** nenhum item `pending` e nenhum provisório na página; texto revisado por Sandrine.

## 9. Deixado para o construtor

- Organização de arquivos e nomes; se usa ou não um passo de build.
- Ícones (SVG próprios ou biblioteca livre embutida).
- Animações discretas (hover, troca de abas).
- Modal versus seção expansível para os detalhes do projeto, desde que fique no estilo Notion.
- README do repositório do portfólio.
