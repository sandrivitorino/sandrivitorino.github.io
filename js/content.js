// Todo o texto do portfólio mora aqui, em português (pt) e inglês (en).
// Regras:
//   - As duas árvores têm exatamente a mesma estrutura (o teste "PT e EN têm a mesma estrutura" confere).
//   - Qualquer item com pending: true NÃO aparece na página. Tire o pending quando o dado estiver confirmado.
//   - repoUrl: null esconde o botão de código. Preencha quando o repositório ficar público.
(function (root) {
  var GITHUB = 'https://github.com/sandrivitorino';

  // Repositórios de estudo do curso de Java (públicos).
  var STUDIES = [
    ['chess-system-java', 'Sistema de xadrez', 'Chess system', 'Jogo de xadrez no terminal, com orientação a objetos e tratamento de exceções.', 'Terminal chess game built with object-oriented design and exception handling.'],
    ['workshop-springboot4-jpa', 'API REST com Spring Boot e JPA', 'REST API with Spring Boot and JPA', 'Web service com entidades, relacionamentos e tratamento de erros.', 'Web service with entities, relationships and error handling.'],
    ['workshopmongo', 'API REST com Spring Boot e MongoDB', 'REST API with Spring Boot and MongoDB', 'Web service com documentos, consultas e objetos aninhados.', 'Web service with documents, queries and nested objects.'],
    ['demo-dao-jdbc', 'Padrão DAO com JDBC', 'DAO pattern with JDBC', 'Acesso a banco de dados organizado com o padrão DAO.', 'Database access organized with the DAO pattern.'],
    ['JavaEE-JPA-Hibernate', 'JPA e Hibernate', 'JPA and Hibernate', 'Mapeamento objeto-relacional com JPA e Hibernate.', 'Object-relational mapping with JPA and Hibernate.'],
    ['banco-de-dados-JDBC', 'Banco de dados com JDBC', 'Databases with JDBC', 'Consultas, inserções e transações com JDBC.', 'Queries, inserts and transactions with JDBC.'],
    ['generics-set-map', 'Generics, Set e Map', 'Generics, Set and Map', 'Coleções e tipos genéricos em Java.', 'Collections and generic types in Java.'],
    ['programacaoFuncional-expressoesLambda', 'Programação funcional e lambdas', 'Functional programming and lambdas', 'Expressões lambda, streams e interfaces funcionais.', 'Lambda expressions, streams and functional interfaces.'],
    ['heranca-polimorfismo', 'Herança e polimorfismo', 'Inheritance and polymorphism', 'Herança, sobreposição e polimorfismo em Java.', 'Inheritance, overriding and polymorphism in Java.'],
    ['interfaces', 'Interfaces', 'Interfaces', 'Interfaces e inversão de dependência em Java.', 'Interfaces and dependency inversion in Java.'],
    ['tratamento-de-excecoes', 'Tratamento de exceções', 'Exception handling', 'Exceções personalizadas e tratamento de erros.', 'Custom exceptions and error handling.'],
    ['trabalhando-com-arquivos', 'Trabalhando com arquivos', 'Working with files', 'Leitura e escrita de arquivos em Java.', 'Reading and writing files in Java.'],
  ];

  function studies(lang) {
    return STUDIES.map(function (s) {
      return {
        id: s[0], kind: 'study', featured: false, status: null,
        title: lang === 'pt' ? s[1] : s[2],
        summary: lang === 'pt' ? s[3] : s[4],
        result: null, tags: ['Java'], icon: 'book', cover: null,
        problem: null, solution: null, decisions: [], stack: [],
        repoUrl: GITHUB + '/' + s[0], demoUrl: null,
      };
    });
  }

  function skills(lang) {
    var pt = lang === 'pt';
    return {
      backend: [
        { name: 'Java', icon: 'java' },
        { name: 'Spring Boot', icon: 'spring' },
        { name: 'JPA / Hibernate', icon: 'database' },
        { name: 'PostgreSQL', icon: 'database' },
        { name: 'MongoDB', icon: 'leaf' },
        { name: 'Flyway', icon: 'database' },
        { name: 'JUnit', icon: 'test' },
      ],
      frontend: [
        { name: 'HTML', icon: 'html' },
        { name: 'CSS', icon: 'css' },
        { name: 'JavaScript', icon: 'js' },
        { name: 'Thymeleaf', icon: 'leaf' },
        { name: 'PWA', icon: 'pwa' },
      ],
      tools: [
        { name: 'Git / GitHub', icon: 'git' },
        { name: 'Docker', icon: 'docker' },
        { name: 'IntelliJ IDEA', icon: 'editor' },
        { name: 'VS Code', icon: 'editor' },
        { name: 'Postman', icon: 'api' },
        { name: 'Photoshop', icon: 'image' },
        { name: 'Canva', icon: 'palette' },
        { name: 'CapCut', icon: 'video' },
        { name: 'Claude Code', icon: 'sparkle' },
        { name: 'ChatGPT', icon: 'openai' },
      ],
      languages: [
        { name: pt ? 'Português (nativo)' : 'Portuguese (native)', icon: 'globe' },
        { name: pt ? 'Inglês (intermediário)' : 'English (intermediate)', icon: 'globe' },
      ],
    };
  }

  function contactLinks(pt) {
    return [
      { label: pt ? 'E-mail' : 'Email', hint: pt ? 'Me conte sua ideia ou proposta' : 'Tell me about your idea or proposal', url: 'mailto:sandrineviturn@gmail.com', icon: 'mail' },
      { label: 'LinkedIn', hint: pt ? 'Vamos nos conectar' : "Let's connect", url: 'https://www.linkedin.com/in/sandrinevitorino/', icon: 'linkedin' },
      { label: 'GitHub', hint: pt ? 'Veja o código dos meus projetos' : 'See the code behind my projects', url: GITHUB, icon: 'github' },
    ];
  }

  var CONTENT = {
    // heroGlass: true deixa a apresentação dentro do cartão de vidro (como era antes); false, direto no fundo.
    // codeComments: false esconde os comentários de código (// skills, // projects...) acima dos títulos.
    meta: { name: 'Sandrine Vitorino', githubUrl: GITHUB, heroGlass: false, codeComments: true },

    // Cores do site. O editar.html muda estes valores; "blur" é a força do desfoque do vidro.
    theme: {
      dark: {
        bg: '#050506', text: 'rgba(255,255,255,.74)', strong: '#f3f4f6', muted: 'rgba(255,255,255,.42)',
        glass: 'rgba(255,255,255,.035)', glassStrong: 'rgba(255,255,255,.07)', glassBorder: 'rgba(255,255,255,.09)', glassHighlight: 'rgba(255,255,255,.14)',
        shadow: '0 10px 40px rgba(0,0,0,.6)',
        blobA: 'rgba(70,90,130,.16)', blobB: 'rgba(60,110,100,.11)', blobC: 'rgba(100,85,130,.11)',
        btnBg: '#f3f4f6', btnText: '#050506', blur: '22px',
      },
      light: {
        bg: '#eceef2', text: 'rgba(20,22,26,.78)', strong: '#121316', muted: 'rgba(20,22,26,.5)',
        glass: 'rgba(255,255,255,.45)', glassStrong: 'rgba(255,255,255,.7)', glassBorder: 'rgba(255,255,255,.75)', glassHighlight: 'rgba(255,255,255,.95)',
        shadow: '0 10px 40px rgba(40,50,70,.12)',
        blobA: 'rgba(140,165,210,.45)', blobB: 'rgba(140,200,190,.38)', blobC: 'rgba(185,170,215,.38)',
        btnBg: '#121316', btnText: '#f3f4f6', blur: '22px',
      },
    },

    pt: {
      ui: {
        title: 'Portfólio',
        viewProjects: 'Ver projetos',
        contactMe: 'Fale comigo',
        copy: 'Copiar',
        copied: 'Copiado',
        openEmail: 'Abrir e-mail',
        skillsTitle: 'Skills',
        projectsTitle: 'Projetos',
        experienceTitle: 'Experiência',
        educationTitle: 'Formação e cursos',
        contactTitle: 'Vamos conversar',
        footer: 'Feito por Sandrine Vitorino',
        close: 'Fechar',
        codeLink: 'Ver código no GitHub',
        demoLink: 'Ver online',
        inProgress: 'Em construção',
        problem: 'Problema',
        solution: 'Solução',
        decisions: 'Decisões técnicas',
        stack: 'Tecnologias',
        noPublicCode: 'Código em revisão; o repositório ainda é privado.',
        openDetails: 'Ver detalhes',
        languageLabel: 'Idioma',
        themeToggle: 'Alternar modo claro e escuro',
        navLabel: 'Seções',
        menu: 'Menu',
        nav: { skills: 'Skills', projects: 'Projetos', experience: 'Experiência', education: 'Formação', contact: 'Contato' },
        tabs: {
          skills: { backend: 'Back-end', frontend: 'Front-end', tools: 'Ferramentas', languages: 'Idiomas' },
          projects: { featured: 'Destaques', all: 'Todos', studies: 'Estudos' },
        },
      },
      hero: {
        greeting: 'Olá, eu sou Sandrine.',
        tagline: 'Desenvolvedora back-end · Java e Spring Boot',
        paragraphs: [
          'Transformo problemas reais em **sistemas que funcionam de verdade**. Sou formada em **Engenharia de Software** e crio soluções para **pequenos comércios**.',
          'Meu projeto principal, o **Caderninho**, substituiu o caderno de fiado do açougue da minha família: faz as contas, avisa quem vence no dia e cobra pelo WhatsApp em dois toques. Trabalho principalmente com **Java e Spring Boot**.',
        ],
        illustration: { src: 'assets/img/illustration.svg', alt: 'Ilustração em traço de uma pessoa usando notebook', placeholder: false },
      },
      skills: skills('pt'),
      projects: [
        {
          id: 'caderninho', kind: 'project', featured: true, status: null,
          title: 'Caderninho',
          summary: 'Controle de fiado no celular para o açougue da minha família, com cobrança pelo WhatsApp.',
          result: 'Em uso diário no açougue da família',
          tags: ['Java', 'Spring Boot', 'PostgreSQL', 'PWA'],
          icon: 'folder',
          cover: { src: 'assets/img/caderninho/hoje.png', alt: 'Tela "Hoje" do Caderninho: dinheiro na rua e clientes vencidos (dados fictícios)' },
          problem: 'O açougue anotava o fiado num caderno de papel. O difícil não era anotar, era cobrar: lembrar quem venceu, quem pagou só uma parte e mandar mensagem para cada cliente.',
          solution: 'Um sistema para usar no celular que substitui o caderno: faz as contas sozinho, mostra na tela "Hoje" o dinheiro na rua e quem está vencido, avisa por notificação quem vence no dia e abre o WhatsApp do cliente com a mensagem de cobrança pronta, com os itens em aberto e a chave Pix.',
          decisions: [
            'Dinheiro sempre em BigDecimal, com 2 casas decimais; nenhum double em valores.',
            'Um único relógio no fuso de Brasília: "vencido" não depende do fuso do servidor, e os testes conseguem fixar a data.',
            'Regra de saldo isolada numa classe sem Spring e sem banco: os pagamentos quitam os itens escolhidos e o restante quita as compras mais antigas primeiro.',
            'Cada envio de formulário leva uma chave única com restrição UNIQUE no banco: um toque duplo em "Salvar" não cria duas vendas.',
            'As telas funcionam até sem JavaScript (Post/Redirect/Get); o JavaScript só melhora a experiência.',
            'Segurança: BCrypt, limite de tentativas de login por IP, CSRF e histórico de alterações com restauração pelo administrador.',
          ],
          stack: ['Java 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'PostgreSQL', 'Flyway', 'Thymeleaf', 'JavaScript', 'Web Push', 'JUnit 5', 'Docker'],
          repoUrl: GITHUB + '/caderninho-app',
          demoUrl: null,
        },
        {
          id: 'worklog', kind: 'project', featured: true, status: null,
          title: 'Worklog',
          summary: 'Diário de aprendizado: você anota o que estudou e uma IA transforma em resumo publicado no seu GitHub.',
          result: 'Dias de estudo sem código também viram histórico no GitHub',
          tags: ['Java', 'Spring Boot', 'GitHub API', 'Gemini'],
          icon: 'folder',
          cover: { src: 'assets/img/worklog/inicio.png', alt: 'Tela inicial do Worklog: registros do dia e o resumo publicado no GitHub' },
          problem: 'Quem estuda programação todo dia nem sempre escreve código: tem dia de leitura, de aula, de reunião. O histórico do GitHub fica vazio e o que foi aprendido se perde.',
          solution: 'Você registra numa frase o que fez no dia. No fim do dia, uma IA (Gemini) transforma os registros num resumo curto; você revisa, e o Worklog publica o arquivo no seu repositório do GitHub, com você como autor do commit. Começou como um bot de Telegram pessoal e virou um serviço web.',
          decisions: [
            'GitHub App em vez de OAuth App: a pessoa instala o app só no repositório de logs, e cada publicação usa um token de curta duração.',
            'O installation_id que volta do GitHub é conferido na API antes de ser salvo, nunca aceito como veio.',
            'Dois gatilhos para o envio automático: um agendador interno a cada 5 min e, para hospedagem gratuita que dorme, um workflow do GitHub Actions a cada 15 min que acorda o app.',
            'SELECT ... FOR UPDATE SKIP LOCKED no PostgreSQL: duas execuções do job nunca publicam duas vezes.',
            'O arquivo do dia é regenerado inteiro a cada publicação: publicar duas vezes nunca duplica texto.',
          ],
          stack: ['Java', 'Spring Boot', 'Spring Security (OAuth2)', 'PostgreSQL', 'Flyway', 'GitHub Apps API', 'Gemini API', 'GitHub Actions', 'HTML', 'JavaScript'],
          repoUrl: GITHUB + '/worklog-web',
          demoUrl: 'https://worklog-sv13.onrender.com/',
        },
        {
          id: 'delivery-saas', kind: 'project', featured: true, status: 'in-progress',
          title: 'Delivery SaaS',
          summary: 'Plataforma de pedidos online para comércios de delivery: cada loja tem seu cardápio e acompanha os pedidos num painel.',
          result: null,
          tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
          icon: 'folder',
          cover: null,
          problem: 'Cada estabelecimento de delivery precisa de um jeito próprio de receber pedidos online, acompanhar cada um e manter o cliente informado.',
          solution: 'Uma plataforma multi-loja: cada loja tem cardápio personalizável e um painel para tocar os pedidos. O cliente compra sem cadastro, acompanha o pedido em tempo real e recebe as atualizações pelo WhatsApp da loja, com Pix online pelo Mercado Pago.',
          decisions: [
            'Monolito modular com Spring Modulith: módulos bem separados dentro de uma aplicação só.',
            'Isolamento por loja: todo dado pertence a um estabelecimento, e as consultas são filtradas por ele.',
            'Autenticação com JWT e refresh token.',
            'Acompanhamento em tempo real com Server-Sent Events; sem conexão, a tela se atualiza a cada 15 segundos.',
            'Credenciais do WhatsApp e do Pix de cada loja guardadas cifradas.',
          ],
          stack: ['Java 21', 'Spring Boot', 'Spring Modulith', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vitest', 'Playwright', 'Docker'],
          repoUrl: null,
          demoUrl: null,
        },
        {
          id: 'quem-saiu', kind: 'project', featured: false, status: null,
          title: 'Quem Saiu?',
          summary: 'Mostra quem deixou de te seguir no Instagram e no X, a partir do arquivo oficial de dados de cada rede.',
          result: 'O arquivo é lido no navegador: os seguidores nunca saem do aparelho',
          tags: ['TypeScript', 'Preact', 'Vite'],
          icon: 'folder',
          cover: null,
          problem: 'Saber quem deixou de te seguir sem entregar sua senha ou seus dados a um aplicativo de terceiros.',
          solution: 'Você baixa o arquivo oficial de dados do Instagram ou do X e abre no site. O arquivo é lido no próprio navegador, e os seguidores nunca saem do aparelho.',
          decisions: [
            'Leitura do arquivo .zip direto no navegador, sem servidor.',
            'Dados guardados localmente com IndexedDB.',
            'Testes com Vitest, incluindo uma conferência com arquivos reais, porque o formato de cada rede muda de tempos em tempos.',
            'Estatística de visitas anônima e sem cookies.',
          ],
          stack: ['TypeScript', 'Preact', 'Vite', 'IndexedDB', 'Vitest', 'Cloudflare Pages'],
          repoUrl: null,
          demoUrl: null,
        },
      ].concat(studies('pt')),
      experience: [
        {
          org: 'Câmara Municipal',
          role: 'Assistente de Comunicação',
          roleDetail: 'com atuação em suporte técnico e operação do sistema legislativo',
          period: '2025 · 1 ano',
          bullets: [
            { text: 'Operei o sistema de votação eletrônica e o painel do plenário nas sessões semanais: abertura de sessões e votações, controle do tempo de fala e monitoramento de áudio.' },
            { text: 'Prestei suporte técnico ao vivo aos vereadores durante as sessões (tablets, microfones e sistema), resolvendo problemas sem interromper os trabalhos.' },
            { text: 'Fiz a ponte com o fornecedor do sistema: diagnosticava o problema, abria o chamado e executava as correções orientadas.' },
            { text: 'Elaborei o relatório técnico ao fim de cada sessão.' },
            { text: 'Dei suporte de TI ao gabinete da presidência (computadores, impressoras e rede).' },
            { text: 'Cuidei das redes sociais da Câmara e das artes da presidência (Photoshop, Canva, CapCut), além de planilhas e documentos.' },
            { text: 'Atendi os vereadores nas sessões semanais, toda segunda-feira.' },
          ],
        },
      ],
      education: [
        { title: 'Bacharelado em Engenharia de Software', provider: null, period: 'dez/2026', status: 'Concluído' },
        { title: 'Java COMPLETO — Programação Orientada a Objetos', provider: 'Nélio Alves · Udemy', period: null, status: 'Concluído' },
        { title: 'Curso de Front-end (HTML, CSS, JavaScript)', provider: 'Gustavo Guanabara · Curso em Vídeo (YouTube)', period: '2022–2023', status: 'Concluído' },
        { title: 'Google UX/UI Design', provider: 'Google · Coursera', period: null, status: 'Concluído' },
      ],
      contact: {
        intro: 'Estou buscando vagas júnior e trainee em desenvolvimento e em outras áreas de TI. Se você tem um comércio e quer um sistema que resolva um problema do dia a dia, também quero conversar.',
        links: contactLinks(true),
      },
    },

    en: {
      ui: {
        title: 'Portfolio',
        viewProjects: 'See projects',
        contactMe: 'Get in touch',
        copy: 'Copy',
        copied: 'Copied',
        openEmail: 'Open email',
        skillsTitle: 'Skills',
        projectsTitle: 'Projects',
        experienceTitle: 'Experience',
        educationTitle: 'Education and courses',
        contactTitle: "Let's talk",
        footer: 'Made by Sandrine Vitorino',
        close: 'Close',
        codeLink: 'View code on GitHub',
        demoLink: 'View live',
        inProgress: 'In progress',
        problem: 'Problem',
        solution: 'Solution',
        decisions: 'Technical decisions',
        stack: 'Tech stack',
        noPublicCode: 'Code under review; the repository is still private.',
        openDetails: 'View details',
        languageLabel: 'Language',
        themeToggle: 'Switch between light and dark mode',
        navLabel: 'Sections',
        menu: 'Menu',
        nav: { skills: 'Skills', projects: 'Projects', experience: 'Experience', education: 'Education', contact: 'Contact' },
        tabs: {
          skills: { backend: 'Back-end', frontend: 'Front-end', tools: 'Tools', languages: 'Languages' },
          projects: { featured: 'Featured', all: 'All projects', studies: 'Studies' },
        },
      },
      hero: {
        greeting: "Hi, I'm Sandrine.",
        tagline: 'Back-end developer · Java and Spring Boot',
        paragraphs: [
          "I turn real problems into **software that actually works**. I'm a **Software Engineering** graduate building solutions for **small businesses**.",
          "My main project, **Caderninho**, replaced the paper store-credit notebook at my family's butcher shop: it does the math, flags who is due today, and sends payment reminders over WhatsApp in two taps. I work mainly with **Java and Spring Boot**.",
        ],
        illustration: { src: 'assets/img/illustration.svg', alt: 'Line drawing of a person using a laptop', placeholder: false },
      },
      skills: skills('en'),
      projects: [
        {
          id: 'caderninho', kind: 'project', featured: true, status: null,
          title: 'Caderninho',
          summary: "A phone-first store-credit tracker for my family's butcher shop, with WhatsApp payment reminders.",
          result: "In daily use at my family's butcher shop",
          tags: ['Java', 'Spring Boot', 'PostgreSQL', 'PWA'],
          icon: 'folder',
          cover: { src: 'assets/img/caderninho/hoje.png', alt: 'Caderninho "Today" screen: outstanding money and overdue customers (sample data)' },
          problem: 'The shop tracked store credit ("fiado") in a paper notebook. Writing it down was easy; collecting was hard: remembering who was overdue, who had paid only part, and messaging each customer.',
          solution: "A phone-first system that replaces the notebook: it does the math, shows on the \"Today\" screen how much money is outstanding and who is overdue, sends a notification with who is due today, and opens the customer's WhatsApp with a ready-made reminder listing the open items and the Pix key.",
          decisions: [
            'Money is always BigDecimal with 2 decimal places; no double for amounts.',
            'A single clock in the Brasília time zone: "overdue" never depends on the server time zone, and tests can pin the date.',
            'Balance rules live in one class with no Spring and no database: payments settle the chosen items first, and the rest settles the oldest purchases.',
            'Every form submission carries a unique key backed by a UNIQUE constraint: a double tap on "Save" never creates two sales.',
            'Screens work even without JavaScript (Post/Redirect/Get); JavaScript only improves the experience.',
            'Security: BCrypt, per-IP login attempt limits, CSRF protection, and a change history the admin can restore from.',
          ],
          stack: ['Java 21', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'PostgreSQL', 'Flyway', 'Thymeleaf', 'JavaScript', 'Web Push', 'JUnit 5', 'Docker'],
          repoUrl: GITHUB + '/caderninho-app',
          demoUrl: null,
        },
        {
          id: 'worklog', kind: 'project', featured: true, status: null,
          title: 'Worklog',
          summary: 'A learning journal: you note what you studied, and AI turns it into a summary published to your GitHub.',
          result: 'Study days without code still show up on GitHub',
          tags: ['Java', 'Spring Boot', 'GitHub API', 'Gemini'],
          icon: 'folder',
          cover: { src: 'assets/img/worklog/inicio.png', alt: 'Worklog start page: the day\'s entries and the summary published to GitHub' },
          problem: "People who study programming every day don't always write code: some days are reading, classes or meetings. Their GitHub history stays empty and what they learned gets lost.",
          solution: 'You log what you did in one sentence. At the end of the day, AI (Gemini) turns the entries into a short summary; you review it, and Worklog publishes the file to your GitHub repository with you as the commit author. It started as a personal Telegram bot and grew into a web service.',
          decisions: [
            'A GitHub App instead of an OAuth App: people install it only on their log repository, and each publish uses a short-lived token.',
            'The installation_id returned by GitHub is verified against the API before it is saved, never trusted as is.',
            'Two triggers for automatic publishing: an internal scheduler every 5 min and, for free hosting that sleeps, a GitHub Actions workflow every 15 min that wakes the app.',
            'SELECT ... FOR UPDATE SKIP LOCKED in PostgreSQL: two job runs never publish twice.',
            "The day's file is regenerated in full on every publish: publishing twice never duplicates text.",
          ],
          stack: ['Java', 'Spring Boot', 'Spring Security (OAuth2)', 'PostgreSQL', 'Flyway', 'GitHub Apps API', 'Gemini API', 'GitHub Actions', 'HTML', 'JavaScript'],
          repoUrl: GITHUB + '/worklog-web',
          demoUrl: 'https://worklog-sv13.onrender.com/',
        },
        {
          id: 'delivery-saas', kind: 'project', featured: true, status: 'in-progress',
          title: 'Delivery SaaS',
          summary: 'An online ordering platform for delivery businesses: each store has its own menu and tracks orders on a dashboard.',
          result: null,
          tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
          icon: 'folder',
          cover: null,
          problem: 'Every delivery business needs its own way to take orders online, track each one, and keep customers informed.',
          solution: "A multi-store platform: each store gets a customizable menu and a dashboard to run its orders. Customers order without signing up, follow their order in real time, and get updates through the store's WhatsApp, with online Pix payments via Mercado Pago.",
          decisions: [
            'A modular monolith with Spring Modulith: well-separated modules inside a single application.',
            'Per-store isolation: every record belongs to a store, and every query is filtered by it.',
            'Authentication with JWT and refresh tokens.',
            'Real-time order tracking with Server-Sent Events; without a connection, the screen refreshes every 15 seconds.',
            "Each store's WhatsApp and Pix credentials are stored encrypted.",
          ],
          stack: ['Java 21', 'Spring Boot', 'Spring Modulith', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Vitest', 'Playwright', 'Docker'],
          repoUrl: null,
          demoUrl: null,
        },
        {
          id: 'quem-saiu', kind: 'project', featured: false, status: null,
          title: 'Quem Saiu?',
          summary: "Shows who unfollowed you on Instagram and X, using each network's official data export.",
          result: 'The file is read in your browser: your followers never leave your device',
          tags: ['TypeScript', 'Preact', 'Vite'],
          icon: 'folder',
          cover: null,
          problem: 'Finding out who unfollowed you without handing your password or your data to a third-party app.',
          solution: 'You download your official data export from Instagram or X and open it on the site. The file is read in your own browser, and your followers never leave your device.',
          decisions: [
            'The .zip export is read directly in the browser, with no server.',
            'Data is stored locally with IndexedDB.',
            "Tests with Vitest, including a check against real exports, because each network's format changes over time.",
            'Anonymous, cookie-free visit analytics.',
          ],
          stack: ['TypeScript', 'Preact', 'Vite', 'IndexedDB', 'Vitest', 'Cloudflare Pages'],
          repoUrl: null,
          demoUrl: null,
        },
      ].concat(studies('en')),
      experience: [
        {
          org: 'City Council',
          role: 'Communications Assistant',
          roleDetail: 'with hands-on work in technical support and operation of the legislative system',
          period: '2025 · 1 year',
          bullets: [
            { text: 'Operated the electronic voting system and the chamber display during weekly sessions: opening sessions and votes, timing speakers, and monitoring audio.' },
            { text: 'Provided live technical support to council members during sessions (tablets, microphones and the system), solving issues without interrupting proceedings.' },
            { text: 'Acted as the link to the system vendor: diagnosed issues, opened tickets, and carried out the fixes they guided.' },
            { text: 'Wrote a technical report at the end of each session.' },
            { text: "Provided IT support to the council president's office (computers, printers and network)." },
            { text: "Managed the council's social media and the president's visual materials (Photoshop, Canva, CapCut), plus spreadsheets and documents." },
            { text: 'Supported the council members at the weekly Monday sessions.' },
          ],
        },
      ],
      education: [
        { title: 'B.Sc. in Software Engineering', provider: null, period: 'Dec 2026', status: 'Completed' },
        { title: 'Java COMPLETO — Object-Oriented Programming', provider: 'Nélio Alves · Udemy', period: null, status: 'Completed' },
        { title: 'Front-end course (HTML, CSS, JavaScript)', provider: 'Gustavo Guanabara · Curso em Vídeo (YouTube)', period: '2022–2023', status: 'Completed' },
        { title: 'Google UX/UI Design', provider: 'Google · Coursera', period: null, status: 'Completed' },
      ],
      contact: {
        intro: "I'm looking for junior and trainee roles in software development and other IT areas. If you run a small business and want software that solves an everyday problem, I'd love to talk too.",
        links: contactLinks(false),
      },
    },
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = CONTENT;
  else root.PORTFOLIO_CONTENT = CONTENT;
})(this);
