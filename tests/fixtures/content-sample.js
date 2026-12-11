// Cópia fixa do conteúdo (dezembro de 2026) usada pelos testes.
// Os testes usam esta cópia, e não o js/content.js, para que editar o portfólio nunca quebre um teste.
(function (root) {
  var CONTENT = {
    "meta": {
      "name": "Sandrine Vitorino",
      "githubUrl": "https://github.com/sandrivitorino"
    },
    "theme": {
      "dark": {
        "bg": "#050506",
        "text": "rgba(255,255,255,.74)",
        "strong": "#f3f4f6",
        "muted": "rgba(255,255,255,.42)",
        "glass": "rgba(255,255,255,.035)",
        "glassStrong": "rgba(255,255,255,.07)",
        "glassBorder": "rgba(255,255,255,.09)",
        "glassHighlight": "rgba(255,255,255,.14)",
        "shadow": "0 10px 40px rgba(0,0,0,.6)",
        "blobA": "rgba(70,90,130,.16)",
        "blobB": "rgba(60,110,100,.11)",
        "blobC": "rgba(100,85,130,.11)",
        "btnBg": "#f3f4f6",
        "btnText": "#050506",
        "blur": "22px"
      },
      "light": {
        "bg": "#eceef2",
        "text": "rgba(20,22,26,.78)",
        "strong": "#121316",
        "muted": "rgba(20,22,26,.5)",
        "glass": "rgba(255,255,255,.45)",
        "glassStrong": "rgba(255,255,255,.7)",
        "glassBorder": "rgba(255,255,255,.75)",
        "glassHighlight": "rgba(255,255,255,.95)",
        "shadow": "0 10px 40px rgba(40,50,70,.12)",
        "blobA": "rgba(140,165,210,.45)",
        "blobB": "rgba(140,200,190,.38)",
        "blobC": "rgba(185,170,215,.38)",
        "btnBg": "#121316",
        "btnText": "#f3f4f6",
        "blur": "22px"
      }
    },
    "pt": {
      "ui": {
        "title": "Portfólio",
        "viewProjects": "Ver projetos",
        "contactMe": "Fale comigo",
        "skillsTitle": "Skills",
        "projectsTitle": "Projetos",
        "experienceTitle": "Experiência",
        "educationTitle": "Formação e cursos",
        "contactTitle": "Vamos conversar",
        "footer": "Feito por Sandrine com HTML, CSS e JavaScript.",
        "close": "Fechar",
        "codeLink": "Ver código no GitHub",
        "demoLink": "Ver online",
        "inProgress": "Em construção",
        "problem": "Problema",
        "solution": "Solução",
        "decisions": "Decisões técnicas",
        "stack": "Tecnologias",
        "noPublicCode": "Código em revisão; o repositório ainda é privado.",
        "openDetails": "Ver detalhes",
        "languageLabel": "Idioma",
        "themeToggle": "Alternar modo claro e escuro",
        "tabs": {
          "skills": {
            "backend": "Back-end",
            "frontend": "Front-end",
            "tools": "Ferramentas",
            "languages": "Idiomas"
          },
          "projects": {
            "featured": "Destaques",
            "all": "Todos",
            "studies": "Estudos"
          }
        }
      },
      "hero": {
        "greeting": "Olá, eu sou Sandrine.",
      "tagline": "Desenvolvedora back-end",
        "paragraphs": [
          "Sou estudante de **Engenharia de Software** (formatura em dezembro de 2026) e crio **sistemas que resolvem problemas reais de pequenos comércios**.",
          "Meu projeto principal, o **Caderninho**, substituiu o caderno de fiado do açougue da minha família: faz as contas, avisa quem vence no dia e cobra pelo WhatsApp em dois toques. Trabalho principalmente com **Java e Spring Boot**."
        ],
        "illustration": {
          "src": "assets/img/illustration.svg",
          "alt": "Ilustração em traço de uma pessoa usando notebook",
          "placeholder": false
        }
      },
      "skills": {
        "backend": [
          {
            "name": "Java",
            "icon": "java"
          },
          {
            "name": "Spring Boot",
            "icon": "spring"
          },
          {
            "name": "JPA / Hibernate",
            "icon": "database"
          },
          {
            "name": "PostgreSQL",
            "icon": "database"
          },
          {
            "name": "MongoDB",
            "icon": "leaf"
          },
          {
            "name": "Flyway",
            "icon": "database"
          },
          {
            "name": "JUnit",
            "icon": "test"
          }
        ],
        "frontend": [
          {
            "name": "HTML",
            "icon": "html"
          },
          {
            "name": "CSS",
            "icon": "css"
          },
          {
            "name": "JavaScript",
            "icon": "js"
          },
          {
            "name": "Thymeleaf",
            "icon": "leaf"
          },
          {
            "name": "PWA",
            "icon": "pwa"
          }
        ],
        "tools": [
          {
            "name": "Git / GitHub",
            "icon": "git"
          },
          {
            "name": "Docker",
            "icon": "docker"
          },
          {
            "name": "IntelliJ IDEA",
            "icon": "editor"
          },
          {
            "name": "VS Code",
            "icon": "editor"
          },
          {
            "name": "Postman",
            "icon": "api"
          },
          {
            "name": "Photoshop",
            "icon": "image"
          },
          {
            "name": "Canva",
            "icon": "palette"
          },
          {
            "name": "CapCut",
            "icon": "video"
          },
          {
            "name": "Figma",
            "icon": "palette",
            "pending": true
          }
        ],
        "languages": [
          {
            "name": "Português (nativo)",
            "icon": "globe"
          },
          {
            "name": "Inglês (intermediário)",
            "icon": "globe"
          }
        ]
      },
      "projects": [
        {
          "id": "caderninho",
          "kind": "project",
          "featured": true,
          "status": null,
          "title": "Caderninho",
          "summary": "Controle de fiado no celular para o açougue da minha família, com cobrança pelo WhatsApp.",
          "result": "Em uso diário no açougue da família",
          "tags": [
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "PWA"
          ],
          "icon": "folder",
          "cover": {
            "src": "assets/img/caderninho/hoje.png",
            "alt": "Tela \"Hoje\" do Caderninho: dinheiro na rua e clientes vencidos (dados fictícios)"
          },
          "problem": "O açougue anotava o fiado num caderno de papel. O difícil não era anotar, era cobrar: lembrar quem venceu, quem pagou só uma parte e mandar mensagem para cada cliente.",
          "solution": "Um sistema para usar no celular que substitui o caderno: faz as contas sozinho, mostra na tela \"Hoje\" o dinheiro na rua e quem está vencido, avisa por notificação quem vence no dia e abre o WhatsApp do cliente com a mensagem de cobrança pronta, com os itens em aberto e a chave Pix.",
          "decisions": [
            "Dinheiro sempre em BigDecimal, com 2 casas decimais; nenhum double em valores.",
            "Um único relógio no fuso de Brasília: \"vencido\" não depende do fuso do servidor, e os testes conseguem fixar a data.",
            "Regra de saldo isolada numa classe sem Spring e sem banco: os pagamentos quitam os itens escolhidos e o restante quita as compras mais antigas primeiro.",
            "Cada envio de formulário leva uma chave única com restrição UNIQUE no banco: um toque duplo em \"Salvar\" não cria duas vendas.",
            "As telas funcionam até sem JavaScript (Post/Redirect/Get); o JavaScript só melhora a experiência.",
            "Segurança: BCrypt, limite de tentativas de login por IP, CSRF e histórico de alterações com restauração pelo administrador."
          ],
          "stack": [
            "Java 21",
            "Spring Boot",
            "Spring Security",
            "Spring Data JPA",
            "PostgreSQL",
            "Flyway",
            "Thymeleaf",
            "JavaScript",
            "Web Push",
            "JUnit 5",
            "Docker"
          ],
          "repoUrl": "https://github.com/sandrivitorino/caderninho-app",
          "demoUrl": null
        },
        {
          "id": "worklog",
          "kind": "project",
          "featured": true,
          "status": null,
          "title": "Worklog",
          "summary": "Diário de aprendizado: você anota o que estudou e uma IA transforma em resumo publicado no seu GitHub.",
          "result": "Dias de estudo sem código também viram histórico no GitHub",
          "tags": [
            "Java",
            "Spring Boot",
            "GitHub API",
            "Gemini"
          ],
          "icon": "folder",
          "cover": null,
          "problem": "Quem estuda programação todo dia nem sempre escreve código: tem dia de leitura, de aula, de reunião. O histórico do GitHub fica vazio e o que foi aprendido se perde.",
          "solution": "Você registra numa frase o que fez no dia. No fim do dia, uma IA (Gemini) transforma os registros num resumo curto; você revisa, e o Worklog publica o arquivo no seu repositório do GitHub, com você como autor do commit. Começou como um bot de Telegram pessoal e virou um serviço web.",
          "decisions": [
            "GitHub App em vez de OAuth App: a pessoa instala o app só no repositório de logs, e cada publicação usa um token de curta duração.",
            "O installation_id que volta do GitHub é conferido na API antes de ser salvo, nunca aceito como veio.",
            "Dois gatilhos para o envio automático: um agendador interno a cada 5 min e, para hospedagem gratuita que dorme, um workflow do GitHub Actions a cada 15 min que acorda o app.",
            "SELECT ... FOR UPDATE SKIP LOCKED no PostgreSQL: duas execuções do job nunca publicam duas vezes.",
            "O arquivo do dia é regenerado inteiro a cada publicação: publicar duas vezes nunca duplica texto."
          ],
          "stack": [
            "Java",
            "Spring Boot",
            "Spring Security (OAuth2)",
            "PostgreSQL",
            "Flyway",
            "GitHub Apps API",
            "Gemini API",
            "GitHub Actions",
            "HTML",
            "JavaScript"
          ],
          "repoUrl": null,
          "demoUrl": null
        },
        {
          "id": "delivery-saas",
          "kind": "project",
          "featured": true,
          "status": "in-progress",
          "title": "Delivery SaaS",
          "summary": "Plataforma de pedidos online para comércios de delivery: cada loja tem seu cardápio e acompanha os pedidos num painel.",
          "result": null,
          "tags": [
            "Java",
            "Spring Boot",
            "React",
            "PostgreSQL"
          ],
          "icon": "folder",
          "cover": null,
          "problem": "Cada estabelecimento de delivery precisa de um jeito próprio de receber pedidos online, acompanhar cada um e manter o cliente informado.",
          "solution": "Uma plataforma multi-loja: cada loja tem cardápio personalizável e um painel para tocar os pedidos. O cliente compra sem cadastro, acompanha o pedido em tempo real e recebe as atualizações pelo WhatsApp da loja, com Pix online pelo Mercado Pago.",
          "decisions": [
            "Monolito modular com Spring Modulith: módulos bem separados dentro de uma aplicação só.",
            "Isolamento por loja: todo dado pertence a um estabelecimento, e as consultas são filtradas por ele.",
            "Autenticação com JWT e refresh token.",
            "Acompanhamento em tempo real com Server-Sent Events; sem conexão, a tela se atualiza a cada 15 segundos.",
            "Credenciais do WhatsApp e do Pix de cada loja guardadas cifradas."
          ],
          "stack": [
            "Java 21",
            "Spring Boot",
            "Spring Modulith",
            "PostgreSQL",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Vite",
            "Vitest",
            "Playwright",
            "Docker"
          ],
          "repoUrl": null,
          "demoUrl": null
        },
        {
          "id": "quem-saiu",
          "kind": "project",
          "featured": false,
          "status": null,
          "title": "Quem Saiu?",
          "summary": "Mostra quem deixou de te seguir no Instagram e no X, a partir do arquivo oficial de dados de cada rede.",
          "result": "O arquivo é lido no navegador: os seguidores nunca saem do aparelho",
          "tags": [
            "TypeScript",
            "Preact",
            "Vite"
          ],
          "icon": "folder",
          "cover": null,
          "problem": "Saber quem deixou de te seguir sem entregar sua senha ou seus dados a um aplicativo de terceiros.",
          "solution": "Você baixa o arquivo oficial de dados do Instagram ou do X e abre no site. O arquivo é lido no próprio navegador, e os seguidores nunca saem do aparelho.",
          "decisions": [
            "Leitura do arquivo .zip direto no navegador, sem servidor.",
            "Dados guardados localmente com IndexedDB.",
            "Testes com Vitest, incluindo uma conferência com arquivos reais, porque o formato de cada rede muda de tempos em tempos.",
            "Estatística de visitas anônima e sem cookies."
          ],
          "stack": [
            "TypeScript",
            "Preact",
            "Vite",
            "IndexedDB",
            "Vitest",
            "Cloudflare Pages"
          ],
          "repoUrl": null,
          "demoUrl": null
        },
        {
          "id": "chess-system-java",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Sistema de xadrez",
          "summary": "Jogo de xadrez no terminal, com orientação a objetos e tratamento de exceções.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/chess-system-java",
          "demoUrl": null
        },
        {
          "id": "workshop-springboot4-jpa",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "API REST com Spring Boot e JPA",
          "summary": "Web service com entidades, relacionamentos e tratamento de erros.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/workshop-springboot4-jpa",
          "demoUrl": null
        },
        {
          "id": "workshopmongo",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "API REST com Spring Boot e MongoDB",
          "summary": "Web service com documentos, consultas e objetos aninhados.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/workshopmongo",
          "demoUrl": null
        },
        {
          "id": "demo-dao-jdbc",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Padrão DAO com JDBC",
          "summary": "Acesso a banco de dados organizado com o padrão DAO.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/demo-dao-jdbc",
          "demoUrl": null
        },
        {
          "id": "JavaEE-JPA-Hibernate",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "JPA e Hibernate",
          "summary": "Mapeamento objeto-relacional com JPA e Hibernate.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/JavaEE-JPA-Hibernate",
          "demoUrl": null
        },
        {
          "id": "banco-de-dados-JDBC",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Banco de dados com JDBC",
          "summary": "Consultas, inserções e transações com JDBC.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/banco-de-dados-JDBC",
          "demoUrl": null
        },
        {
          "id": "generics-set-map",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Generics, Set e Map",
          "summary": "Coleções e tipos genéricos em Java.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/generics-set-map",
          "demoUrl": null
        },
        {
          "id": "programacaoFuncional-expressoesLambda",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Programação funcional e lambdas",
          "summary": "Expressões lambda, streams e interfaces funcionais.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/programacaoFuncional-expressoesLambda",
          "demoUrl": null
        },
        {
          "id": "heranca-polimorfismo",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Herança e polimorfismo",
          "summary": "Herança, sobreposição e polimorfismo em Java.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/heranca-polimorfismo",
          "demoUrl": null
        },
        {
          "id": "interfaces",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Interfaces",
          "summary": "Interfaces e inversão de dependência em Java.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/interfaces",
          "demoUrl": null
        },
        {
          "id": "tratamento-de-excecoes",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Tratamento de exceções",
          "summary": "Exceções personalizadas e tratamento de erros.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/tratamento-de-excecoes",
          "demoUrl": null
        },
        {
          "id": "trabalhando-com-arquivos",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Trabalhando com arquivos",
          "summary": "Leitura e escrita de arquivos em Java.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/trabalhando-com-arquivos",
          "demoUrl": null
        }
      ],
      "experience": [
        {
          "org": "Câmara Municipal",
          "role": "Assistente de Comunicação",
          "roleDetail": "com atuação em suporte técnico e operação do sistema legislativo",
          "period": "2025 · 1 ano",
          "bullets": [
            {
              "text": "Operei o sistema de votação eletrônica e o painel do plenário nas sessões semanais: abertura de sessões e votações, controle do tempo de fala e monitoramento de áudio."
            },
            {
              "text": "Prestei suporte técnico ao vivo aos vereadores durante as sessões (tablets, microfones e sistema), resolvendo problemas sem interromper os trabalhos."
            },
            {
              "text": "Fiz a ponte com o fornecedor do sistema: diagnosticava o problema, abria o chamado e executava as correções orientadas."
            },
            {
              "text": "Elaborei o relatório técnico ao fim de cada sessão."
            },
            {
              "text": "Dei suporte de TI ao gabinete da presidência (computadores, impressoras e rede)."
            },
            {
              "text": "Cuidei das redes sociais da Câmara e das artes da presidência (Photoshop, Canva, CapCut), além de planilhas e documentos."
            },
            {
              "text": "Atendi [N] vereadores nas sessões semanais, toda segunda-feira.",
              "pending": true
            }
          ]
        }
      ],
      "education": [
        {
          "title": "Bacharelado em Engenharia de Software",
          "provider": null,
          "period": "Conclusão em dez/2026",
          "status": "Em curso"
        },
        {
          "title": "Java COMPLETO — Programação Orientada a Objetos",
          "provider": "Nélio Alves · Udemy",
          "period": null,
          "status": "Concluído"
        },
        {
          "title": "Curso de Front-end (HTML, CSS, JavaScript)",
          "provider": "Gustavo Guanabara · Curso em Vídeo (YouTube)",
          "period": "2022–2023",
          "status": null
        },
        {
          "title": "Google UX Design",
          "provider": "Google · Coursera",
          "period": null,
          "status": "Cursado; certificado não emitido"
        }
      ],
      "contact": {
        "intro": "Estou buscando vagas júnior e trainee em desenvolvimento e em outras áreas de TI. Se você tem um comércio e quer um sistema que resolva um problema do dia a dia, também quero conversar.",
        "links": [
          {
            "label": "GitHub",
            "url": "https://github.com/sandrivitorino",
            "icon": "github",
            "pending": true
          },
          {
            "label": "LinkedIn",
            "url": "",
            "icon": "linkedin",
            "pending": true
          },
          {
            "label": "E-mail",
            "url": "",
            "icon": "mail",
            "pending": true
          },
          {
            "label": "WhatsApp",
            "url": "",
            "icon": "whatsapp",
            "pending": true
          }
        ]
      }
    },
    "en": {
      "ui": {
        "title": "Portfolio",
        "viewProjects": "See projects",
        "contactMe": "Get in touch",
        "skillsTitle": "Skills",
        "projectsTitle": "Projects",
        "experienceTitle": "Experience",
        "educationTitle": "Education and courses",
        "contactTitle": "Let's talk",
        "footer": "Built by Sandrine with HTML, CSS and JavaScript.",
        "close": "Close",
        "codeLink": "View code on GitHub",
        "demoLink": "View live",
        "inProgress": "In progress",
        "problem": "Problem",
        "solution": "Solution",
        "decisions": "Technical decisions",
        "stack": "Tech stack",
        "noPublicCode": "Code under review; the repository is still private.",
        "openDetails": "View details",
        "languageLabel": "Language",
        "themeToggle": "Switch between light and dark mode",
        "tabs": {
          "skills": {
            "backend": "Back-end",
            "frontend": "Front-end",
            "tools": "Tools",
            "languages": "Languages"
          },
          "projects": {
            "featured": "Featured",
            "all": "All projects",
            "studies": "Studies"
          }
        }
      },
      "hero": {
        "greeting": "Hi, I'm Sandrine.",
      "tagline": "Back-end developer",
        "paragraphs": [
          "I'm a **Software Engineering** student (graduating December 2026) who builds **software that solves real problems for small businesses**.",
          "My main project, **Caderninho**, replaced the paper store-credit notebook at my family's butcher shop: it does the math, flags who is due today, and sends payment reminders over WhatsApp in two taps. I work mainly with **Java and Spring Boot**."
        ],
        "illustration": {
          "src": "assets/img/illustration.svg",
          "alt": "Line drawing of a person using a laptop",
          "placeholder": false
        }
      },
      "skills": {
        "backend": [
          {
            "name": "Java",
            "icon": "java"
          },
          {
            "name": "Spring Boot",
            "icon": "spring"
          },
          {
            "name": "JPA / Hibernate",
            "icon": "database"
          },
          {
            "name": "PostgreSQL",
            "icon": "database"
          },
          {
            "name": "MongoDB",
            "icon": "leaf"
          },
          {
            "name": "Flyway",
            "icon": "database"
          },
          {
            "name": "JUnit",
            "icon": "test"
          }
        ],
        "frontend": [
          {
            "name": "HTML",
            "icon": "html"
          },
          {
            "name": "CSS",
            "icon": "css"
          },
          {
            "name": "JavaScript",
            "icon": "js"
          },
          {
            "name": "Thymeleaf",
            "icon": "leaf"
          },
          {
            "name": "PWA",
            "icon": "pwa"
          }
        ],
        "tools": [
          {
            "name": "Git / GitHub",
            "icon": "git"
          },
          {
            "name": "Docker",
            "icon": "docker"
          },
          {
            "name": "IntelliJ IDEA",
            "icon": "editor"
          },
          {
            "name": "VS Code",
            "icon": "editor"
          },
          {
            "name": "Postman",
            "icon": "api"
          },
          {
            "name": "Photoshop",
            "icon": "image"
          },
          {
            "name": "Canva",
            "icon": "palette"
          },
          {
            "name": "CapCut",
            "icon": "video"
          },
          {
            "name": "Figma",
            "icon": "palette",
            "pending": true
          }
        ],
        "languages": [
          {
            "name": "Portuguese (native)",
            "icon": "globe"
          },
          {
            "name": "English (intermediate)",
            "icon": "globe"
          }
        ]
      },
      "projects": [
        {
          "id": "caderninho",
          "kind": "project",
          "featured": true,
          "status": null,
          "title": "Caderninho",
          "summary": "A phone-first store-credit tracker for my family's butcher shop, with WhatsApp payment reminders.",
          "result": "In daily use at my family's butcher shop",
          "tags": [
            "Java",
            "Spring Boot",
            "PostgreSQL",
            "PWA"
          ],
          "icon": "folder",
          "cover": {
            "src": "assets/img/caderninho/hoje.png",
            "alt": "Caderninho \"Today\" screen: outstanding money and overdue customers (sample data)"
          },
          "problem": "The shop tracked store credit (\"fiado\") in a paper notebook. Writing it down was easy; collecting was hard: remembering who was overdue, who had paid only part, and messaging each customer.",
          "solution": "A phone-first system that replaces the notebook: it does the math, shows on the \"Today\" screen how much money is outstanding and who is overdue, sends a notification with who is due today, and opens the customer's WhatsApp with a ready-made reminder listing the open items and the Pix key.",
          "decisions": [
            "Money is always BigDecimal with 2 decimal places; no double for amounts.",
            "A single clock in the Brasília time zone: \"overdue\" never depends on the server time zone, and tests can pin the date.",
            "Balance rules live in one class with no Spring and no database: payments settle the chosen items first, and the rest settles the oldest purchases.",
            "Every form submission carries a unique key backed by a UNIQUE constraint: a double tap on \"Save\" never creates two sales.",
            "Screens work even without JavaScript (Post/Redirect/Get); JavaScript only improves the experience.",
            "Security: BCrypt, per-IP login attempt limits, CSRF protection, and a change history the admin can restore from."
          ],
          "stack": [
            "Java 21",
            "Spring Boot",
            "Spring Security",
            "Spring Data JPA",
            "PostgreSQL",
            "Flyway",
            "Thymeleaf",
            "JavaScript",
            "Web Push",
            "JUnit 5",
            "Docker"
          ],
          "repoUrl": "https://github.com/sandrivitorino/caderninho-app",
          "demoUrl": null
        },
        {
          "id": "worklog",
          "kind": "project",
          "featured": true,
          "status": null,
          "title": "Worklog",
          "summary": "A learning journal: you note what you studied, and AI turns it into a summary published to your GitHub.",
          "result": "Study days without code still show up on GitHub",
          "tags": [
            "Java",
            "Spring Boot",
            "GitHub API",
            "Gemini"
          ],
          "icon": "folder",
          "cover": null,
          "problem": "People who study programming every day don't always write code: some days are reading, classes or meetings. Their GitHub history stays empty and what they learned gets lost.",
          "solution": "You log what you did in one sentence. At the end of the day, AI (Gemini) turns the entries into a short summary; you review it, and Worklog publishes the file to your GitHub repository with you as the commit author. It started as a personal Telegram bot and grew into a web service.",
          "decisions": [
            "A GitHub App instead of an OAuth App: people install it only on their log repository, and each publish uses a short-lived token.",
            "The installation_id returned by GitHub is verified against the API before it is saved, never trusted as is.",
            "Two triggers for automatic publishing: an internal scheduler every 5 min and, for free hosting that sleeps, a GitHub Actions workflow every 15 min that wakes the app.",
            "SELECT ... FOR UPDATE SKIP LOCKED in PostgreSQL: two job runs never publish twice.",
            "The day's file is regenerated in full on every publish: publishing twice never duplicates text."
          ],
          "stack": [
            "Java",
            "Spring Boot",
            "Spring Security (OAuth2)",
            "PostgreSQL",
            "Flyway",
            "GitHub Apps API",
            "Gemini API",
            "GitHub Actions",
            "HTML",
            "JavaScript"
          ],
          "repoUrl": null,
          "demoUrl": null
        },
        {
          "id": "delivery-saas",
          "kind": "project",
          "featured": true,
          "status": "in-progress",
          "title": "Delivery SaaS",
          "summary": "An online ordering platform for delivery businesses: each store has its own menu and tracks orders on a dashboard.",
          "result": null,
          "tags": [
            "Java",
            "Spring Boot",
            "React",
            "PostgreSQL"
          ],
          "icon": "folder",
          "cover": null,
          "problem": "Every delivery business needs its own way to take orders online, track each one, and keep customers informed.",
          "solution": "A multi-store platform: each store gets a customizable menu and a dashboard to run its orders. Customers order without signing up, follow their order in real time, and get updates through the store's WhatsApp, with online Pix payments via Mercado Pago.",
          "decisions": [
            "A modular monolith with Spring Modulith: well-separated modules inside a single application.",
            "Per-store isolation: every record belongs to a store, and every query is filtered by it.",
            "Authentication with JWT and refresh tokens.",
            "Real-time order tracking with Server-Sent Events; without a connection, the screen refreshes every 15 seconds.",
            "Each store's WhatsApp and Pix credentials are stored encrypted."
          ],
          "stack": [
            "Java 21",
            "Spring Boot",
            "Spring Modulith",
            "PostgreSQL",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Vite",
            "Vitest",
            "Playwright",
            "Docker"
          ],
          "repoUrl": null,
          "demoUrl": null
        },
        {
          "id": "quem-saiu",
          "kind": "project",
          "featured": false,
          "status": null,
          "title": "Quem Saiu?",
          "summary": "Shows who unfollowed you on Instagram and X, using each network's official data export.",
          "result": "The file is read in your browser: your followers never leave your device",
          "tags": [
            "TypeScript",
            "Preact",
            "Vite"
          ],
          "icon": "folder",
          "cover": null,
          "problem": "Finding out who unfollowed you without handing your password or your data to a third-party app.",
          "solution": "You download your official data export from Instagram or X and open it on the site. The file is read in your own browser, and your followers never leave your device.",
          "decisions": [
            "The .zip export is read directly in the browser, with no server.",
            "Data is stored locally with IndexedDB.",
            "Tests with Vitest, including a check against real exports, because each network's format changes over time.",
            "Anonymous, cookie-free visit analytics."
          ],
          "stack": [
            "TypeScript",
            "Preact",
            "Vite",
            "IndexedDB",
            "Vitest",
            "Cloudflare Pages"
          ],
          "repoUrl": null,
          "demoUrl": null
        },
        {
          "id": "chess-system-java",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Chess system",
          "summary": "Terminal chess game built with object-oriented design and exception handling.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/chess-system-java",
          "demoUrl": null
        },
        {
          "id": "workshop-springboot4-jpa",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "REST API with Spring Boot and JPA",
          "summary": "Web service with entities, relationships and error handling.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/workshop-springboot4-jpa",
          "demoUrl": null
        },
        {
          "id": "workshopmongo",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "REST API with Spring Boot and MongoDB",
          "summary": "Web service with documents, queries and nested objects.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/workshopmongo",
          "demoUrl": null
        },
        {
          "id": "demo-dao-jdbc",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "DAO pattern with JDBC",
          "summary": "Database access organized with the DAO pattern.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/demo-dao-jdbc",
          "demoUrl": null
        },
        {
          "id": "JavaEE-JPA-Hibernate",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "JPA and Hibernate",
          "summary": "Object-relational mapping with JPA and Hibernate.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/JavaEE-JPA-Hibernate",
          "demoUrl": null
        },
        {
          "id": "banco-de-dados-JDBC",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Databases with JDBC",
          "summary": "Queries, inserts and transactions with JDBC.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/banco-de-dados-JDBC",
          "demoUrl": null
        },
        {
          "id": "generics-set-map",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Generics, Set and Map",
          "summary": "Collections and generic types in Java.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/generics-set-map",
          "demoUrl": null
        },
        {
          "id": "programacaoFuncional-expressoesLambda",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Functional programming and lambdas",
          "summary": "Lambda expressions, streams and functional interfaces.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/programacaoFuncional-expressoesLambda",
          "demoUrl": null
        },
        {
          "id": "heranca-polimorfismo",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Inheritance and polymorphism",
          "summary": "Inheritance, overriding and polymorphism in Java.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/heranca-polimorfismo",
          "demoUrl": null
        },
        {
          "id": "interfaces",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Interfaces",
          "summary": "Interfaces and dependency inversion in Java.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/interfaces",
          "demoUrl": null
        },
        {
          "id": "tratamento-de-excecoes",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Exception handling",
          "summary": "Custom exceptions and error handling.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/tratamento-de-excecoes",
          "demoUrl": null
        },
        {
          "id": "trabalhando-com-arquivos",
          "kind": "study",
          "featured": false,
          "status": null,
          "title": "Working with files",
          "summary": "Reading and writing files in Java.",
          "result": null,
          "tags": [
            "Java"
          ],
          "icon": "book",
          "cover": null,
          "problem": null,
          "solution": null,
          "decisions": [],
          "stack": [],
          "repoUrl": "https://github.com/sandrivitorino/trabalhando-com-arquivos",
          "demoUrl": null
        }
      ],
      "experience": [
        {
          "org": "City Council",
          "role": "Communications Assistant",
          "roleDetail": "with hands-on work in technical support and operation of the legislative system",
          "period": "2025 · 1 year",
          "bullets": [
            {
              "text": "Operated the electronic voting system and the chamber display during weekly sessions: opening sessions and votes, timing speakers, and monitoring audio."
            },
            {
              "text": "Provided live technical support to council members during sessions (tablets, microphones and the system), solving issues without interrupting proceedings."
            },
            {
              "text": "Acted as the link to the system vendor: diagnosed issues, opened tickets, and carried out the fixes they guided."
            },
            {
              "text": "Wrote a technical report at the end of each session."
            },
            {
              "text": "Provided IT support to the council president's office (computers, printers and network)."
            },
            {
              "text": "Managed the council's social media and the president's visual materials (Photoshop, Canva, CapCut), plus spreadsheets and documents."
            },
            {
              "text": "Supported [N] council members at the weekly Monday sessions.",
              "pending": true
            }
          ]
        }
      ],
      "education": [
        {
          "title": "B.Sc. in Software Engineering",
          "provider": null,
          "period": "Graduating Dec 2026",
          "status": "In progress"
        },
        {
          "title": "Java COMPLETO — Object-Oriented Programming",
          "provider": "Nélio Alves · Udemy",
          "period": null,
          "status": "Completed"
        },
        {
          "title": "Front-end course (HTML, CSS, JavaScript)",
          "provider": "Gustavo Guanabara · Curso em Vídeo (YouTube)",
          "period": "2022–2023",
          "status": null
        },
        {
          "title": "Google UX Design",
          "provider": "Google · Coursera",
          "period": null,
          "status": "Completed coursework; certificate not issued"
        }
      ],
      "contact": {
        "intro": "I'm looking for junior and trainee roles in software development and other IT areas. If you run a small business and want software that solves an everyday problem, I'd love to talk too.",
        "links": [
          {
            "label": "GitHub",
            "url": "https://github.com/sandrivitorino",
            "icon": "github",
            "pending": true
          },
          {
            "label": "LinkedIn",
            "url": "",
            "icon": "linkedin",
            "pending": true
          },
          {
            "label": "E-mail",
            "url": "",
            "icon": "mail",
            "pending": true
          },
          {
            "label": "WhatsApp",
            "url": "",
            "icon": "whatsapp",
            "pending": true
          }
        ]
      }
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = CONTENT;
  else root.PORTFOLIO_CONTENT = CONTENT;
})(this);
