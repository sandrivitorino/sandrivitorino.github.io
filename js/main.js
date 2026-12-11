// Monta a página a partir do content.js e liga temas, digitação, abas, detalhe e animações.
(function () {
  var P = window.Portfolio;
  var C = window.PORTFOLIO_CONTENT;
  var root = document.documentElement;
  var storage = null;
  try { storage = window.localStorage; } catch (e) { storage = null; }

  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  // Dentro do editar.html a página roda como prévia: recebe o conteúdo editado e não anima a digitação.
  var preview = /[?&]preview=1(&|$)/.test(window.location.search);

  var SKILL_TABS = [
    { id: 'backend', icon: 'database' },
    { id: 'frontend', icon: 'html' },
    { id: 'tools', icon: 'wrench' },
    { id: 'languages', icon: 'globe' },
  ];
  var PROJECT_TABS = [
    { id: 'featured', icon: 'sparkle' },
    { id: 'all', icon: 'grid' },
    { id: 'studies', icon: 'book' },
  ];

  var state = {
    lang: P.detectLanguage(P.readSavedLanguage(storage), navigator.languages),
    skillsTab: 'backend',
    projectsTab: 'featured',
    openProjectId: null,
  };

  var dialog = document.getElementById('project-detail');
  var lastCard = null;

  function L() { return C[state.lang]; }
  function mount(name) { return document.querySelector('[data-mount="' + name + '"]'); }
  function sleep(ms) { return new Promise(function (resolve) { setTimeout(resolve, ms); }); }

  // ---------- Tema ----------
  function applyThemeColors() {
    var style = document.getElementById('theme-vars');
    if (!style) {
      style = document.createElement('style');
      style.id = 'theme-vars';
      document.head.appendChild(style);
    }
    // Cor inválida no content.js: ficam as cores padrão do tokens.css, a página não quebra.
    try { style.textContent = P.themeToCss(C.theme); } catch (e) { style.textContent = ''; }
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  }

  // ---------- Pílulas deslizantes (abas e PT | EN) ----------
  function moveIndicator(group) {
    var wrap = document.querySelector('[data-tabs="' + group + '"]');
    if (!wrap) return;
    var active = wrap.querySelector('[aria-selected="true"]');
    var ind = wrap.querySelector('.tab-indicator');
    if (!active) { ind.style.width = '0'; return; }
    ind.style.left = (active.offsetLeft + 4) + 'px';
    ind.style.width = active.offsetWidth + 'px';
  }

  function moveThumbs() {
    document.querySelectorAll('.seg').forEach(function (seg) {
      var b = seg.querySelector('[aria-pressed="true"]');
      var t = seg.querySelector('.thumb');
      if (!b || !t) return;
      t.style.left = b.offsetLeft + 'px';
      t.style.width = b.offsetWidth + 'px';
    });
  }

  // Abas em carrossel: marca de que lado ainda tem abas escondidas (a borda esmaece).
  function updateFades(wrap) {
    var max = wrap.scrollWidth - wrap.clientWidth;
    wrap.classList.toggle('more-left', wrap.scrollLeft > 2);
    wrap.classList.toggle('more-right', wrap.scrollLeft < max - 2);
  }
  // Rola as abas para a escolhida ficar no meio (no celular, nada fica cortado).
  function centerActive(group, smooth) {
    var wrap = document.querySelector('[data-tabs="' + group + '"]');
    if (!wrap) return;
    var active = wrap.querySelector('[aria-selected="true"]');
    if (active && wrap.scrollWidth > wrap.clientWidth) {
      var left = active.offsetLeft - (wrap.clientWidth - active.offsetWidth) / 2;
      wrap.scrollTo({ left: Math.max(0, left), behavior: smooth && !reduce ? 'smooth' : 'auto' });
    }
    updateFades(wrap);
  }
  document.querySelectorAll('.tabs-wrap').forEach(function (wrap) {
    wrap.addEventListener('scroll', function () { updateFades(wrap); }, { passive: true });
  });

  // ---------- Seção atual na barra ----------
  // Ao rolar, destaca na barra a seção que está sendo lida (no celular, dentro do menu também).
  var spyIds = ['skills', 'projects', 'experience', 'education', 'contact'];
  var spyTicking = false;
  function updateSpy() {
    spyTicking = false;
    var sections = spyIds.map(function (id) { return document.getElementById(id); })
      .filter(function (el) { return el && !el.hidden; })
      .map(function (el) { return { id: el.id, top: el.getBoundingClientRect().top + window.scrollY }; });
    var line = window.scrollY + window.innerHeight * 0.35;
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    var current = P.pickSection(sections, line, atBottom && window.scrollY > 0);
    document.querySelectorAll('.nav a[data-scroll]').forEach(function (a) {
      if (a.getAttribute('data-scroll') === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    var bar = document.querySelector('.topbar');
    if (bar) bar.classList.toggle('in-section', !!current);
  }
  function requestSpy() {
    if (spyTicking) return;
    spyTicking = true;
    requestAnimationFrame(updateSpy);
  }
  window.addEventListener('scroll', requestSpy, { passive: true });

  function moveAll() {
    requestSpy();
    moveIndicator('skills'); moveIndicator('projects'); moveThumbs();
    centerActive('skills', false); centerActive('projects', false);
  }

  // ---------- Apresentação (opção E) ----------
  // 1º parágrafo e botões aparecem na hora. A saudação é digitada; o cursor pisca no fim do 1º parágrafo,
  // desce e escreve o 2º. O 2º parágrafo inteiro (invisível) segura o espaço, então nada pula.
  var hero = {
    greet: document.querySelector('[data-hero="greet"]'),
    greetGhost: document.querySelector('[data-hero="greet-ghost"]'),
    tagline: document.querySelector('[data-hero="tagline"]'),
    p1: document.querySelector('[data-hero="p1"]'),
    ghost: document.querySelector('[data-hero="ghost"]'),
    live: document.querySelector('[data-hero="live"]'),
    caret: document.getElementById('caret'),
    run: 0,
    started: false,
  };
  var CARET_SLOT = '<span class="caret" data-caret-slot style="visibility:hidden"></span>';

  function heroTexts() {
    var h = L().hero;
    return { greeting: h.greeting, p1: h.paragraphs[0] || '', p2: h.paragraphs[1] || '' };
  }

  // Monta o que é fixo: texto completo para leitor de tela, 1º parágrafo e o espaço do 2º.
  function heroBase() {
    var t = heroTexts();
    mount('hero-sr').innerHTML = '<h2>' + P.escapeHtml(t.greeting) + '</h2>' +
      '<p>' + P.escapeHtml(L().hero.tagline || '') + '</p>' +
      L().hero.paragraphs.map(function (p) { return '<p>' + P.richText(p) + '</p>'; }).join('');
    mount('hero-alt').textContent = L().hero.illustration.alt;
    // O "slot" invisível no fim reserva a largura do cursor: ele pode pousar ali sem empurrar a linha.
    hero.tagline.textContent = L().hero.tagline || '';
    hero.greetGhost.textContent = t.greeting;
    hero.greetGhost.insertAdjacentHTML('beforeend', CARET_SLOT);
    hero.p1.innerHTML = P.richText(t.p1) + CARET_SLOT;
    hero.ghost.innerHTML = P.richText(t.p2) + CARET_SLOT;
    return t;
  }

  function placeCaret(where) {
    document.querySelectorAll('[data-caret-slot]').forEach(function (s) { s.style.display = ''; });
    if (where === 'greet') { hero.greet.parentNode.appendChild(hero.caret); return; }
    var target = where === 'p1' ? hero.p1 : hero.live;
    if (where === 'p1') {
      var slot = hero.p1.querySelector('[data-caret-slot]');
      slot.style.display = 'none';
      hero.p1.insertBefore(hero.caret, slot);
    } else {
      target.appendChild(hero.caret);
    }
  }

  function heroInstant() {
    hero.run++;
    hero.started = true;
    var t = heroBase();
    hero.greet.textContent = t.greeting;
    hero.live.innerHTML = P.richText(t.p2);
    hero.caret.classList.remove('typing');
    placeCaret(t.p2 ? 'live' : 'p1');
  }

  async function typeHero() {
    if (hero.started) return;
    hero.started = true;
    var run = ++hero.run;
    var t = heroTexts();
    hero.caret.classList.add('typing');
    placeCaret('greet');
    await sleep(500);
    for (var i = 0; i < t.greeting.length; i++) {
      if (run !== hero.run) return;
      hero.greet.textContent += t.greeting[i];
      await sleep(55 + Math.random() * 45);
    }
    if (run !== hero.run) return;
    // O cursor pousa no fim do 1º parágrafo e pisca: "ainda vem mais".
    hero.caret.classList.remove('typing');
    placeCaret('p1');
    await sleep(1400);
    if (run !== hero.run) return;
    if (!t.p2) return; // sem 2º parágrafo: o cursor fica piscando no fim do 1º
    // Desce e escreve o 2º parágrafo.
    hero.caret.classList.add('typing');
    placeCaret('live');
    await sleep(250);
    var segs = P.segments(t.p2);
    var total = segs.reduce(function (n, s) { return n + s.text.length; }, 0);
    var typed = document.createElement('span');
    hero.live.textContent = '';
    hero.live.appendChild(typed);
    hero.live.appendChild(hero.caret);
    for (var c = 1; c <= total; c++) {
      if (run !== hero.run) return;
      typed.innerHTML = P.typedHtml(segs, c);
      await sleep(12 + Math.random() * 14);
    }
    if (run === hero.run) hero.caret.classList.remove('typing');
  }

  // ---------- Página ----------
  // Só oferece abas que têm algum item visível.
  function tabsFor(group) {
    var ui = L().ui;
    if (group === 'skills') {
      return SKILL_TABS
        .filter(function (t) { return P.visible(L().skills[t.id]).length > 0; })
        .map(function (t) { return { id: t.id, icon: t.icon, label: ui.tabs.skills[t.id] }; });
    }
    return PROJECT_TABS
      .filter(function (t) { return P.projectsForTab(L().projects, t.id).length > 0; })
      .map(function (t) { return { id: t.id, icon: t.icon, label: ui.tabs.projects[t.id] }; });
  }

  function findProject(id) {
    return L().projects.filter(function (p) { return p.id === id; })[0] || null;
  }

  function renderGroup(group, animate) {
    var key = group + 'Tab';
    var tabs = tabsFor(group);
    if (!tabs.some(function (t) { return t.id === state[key]; }) && tabs.length) state[key] = tabs[0].id;
    mount(group + '-tabs').innerHTML = P.renderTabs(group, tabs, state[key]);
    var panel = mount(group + '-panel');
    panel.innerHTML = group === 'skills'
      ? P.renderSkillPanel(L().skills[state[key]] || [])
      : P.renderProjectCards(P.projectsForTab(L().projects, state[key]), L().ui);
    panel.setAttribute('aria-labelledby', 'tab-' + group + '-' + state[key]);
    document.getElementById(group).hidden = tabs.length === 0;
    if (animate && !reduce) {
      panel.classList.remove('panel-swap');
      void panel.offsetWidth; // reinicia a animação
      panel.classList.add('panel-swap');
    }
    requestAnimationFrame(function () { moveIndicator(group); centerActive(group, animate); });
  }

  function renderDetail() {
    var project = state.openProjectId && findProject(state.openProjectId);
    if (project) mount('detail').innerHTML = P.renderProjectDetail(project, L().ui);
  }

  function render() {
    var lang = L();
    var ui = lang.ui;

    root.lang = P.htmlLang(state.lang);
    document.getElementById('hero').classList.toggle('glass', C.meta.heroGlass === true);
    document.body.classList.toggle('no-comments', C.meta.codeComments === false);
    document.querySelector('[data-menu-toggle]').setAttribute('aria-label', ui.menu);
    document.title = C.meta.name + ' · ' + ui.title;
    document.querySelectorAll('[data-ui]').forEach(function (el) { el.textContent = ui[el.getAttribute('data-ui')]; });
    document.querySelectorAll('.lang-switch').forEach(function (el) { el.setAttribute('aria-label', ui.languageLabel); });
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === state.lang));
    });
    document.querySelector('[data-theme-toggle]').setAttribute('aria-label', ui.themeToggle);
    mount('hero-actions').innerHTML =
      '<a class="btn btn-primary" href="#projects" data-scroll="projects">' + P.escapeHtml(ui.viewProjects) + '</a>' +
      '<a class="btn btn-secondary" href="#contact" data-scroll="contact">' + P.escapeHtml(ui.contactMe) + '</a>';

    renderGroup('skills', false);
    renderGroup('projects', false);

    mount('experience').innerHTML = P.renderExperience(lang.experience);
    document.getElementById('experience').hidden = P.visible(lang.experience).length === 0;
    mount('education').innerHTML = P.renderEducation(lang.education);
    document.getElementById('education').hidden = P.visible(lang.education).length === 0;
    mount('contact').innerHTML = P.renderContact(lang.contact, ui);

    // Menu da barra de cima: só as seções que aparecem na página.
    var nav = mount('nav');
    nav.setAttribute('aria-label', ui.navLabel);
    nav.innerHTML = ['skills', 'projects', 'experience', 'education', 'contact']
      .filter(function (id) { return !document.getElementById(id).hidden; })
      .map(function (id) { return '<a href="#' + id + '" data-scroll="' + id + '">' + P.escapeHtml(ui.nav[id]) + '</a>'; }).join('');
    requestSpy(); // a barra foi refeita (ex.: troca de idioma): marca de novo a seção atual

    renderDetail();
    moveThumbs();
  }

  function setLang(lang) {
    if (lang === state.lang) return;
    state.lang = lang;
    P.saveLanguage(storage, lang);
    render();
    heroInstant(); // trocou no meio da digitação? Mostra tudo pronto no novo idioma.
  }

  function selectTab(group, id) {
    state[group + 'Tab'] = id;
    renderGroup(group, true);
    var tab = document.getElementById('tab-' + group + '-' + id);
    if (tab) tab.focus();
  }

  // ---------- Detalhe do projeto ----------
  function openProject(id, card) {
    if (!findProject(id)) return;
    state.openProjectId = id;
    lastCard = card || null;
    renderDetail();
    dialog.classList.remove('closing');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    moveThumbs();
  }

  function closeDetail() {
    if (!dialog.open || dialog.classList.contains('closing')) return;
    dialog.classList.add('closing');
    setTimeout(function () {
      dialog.close();
      dialog.classList.remove('closing');
    }, reduce ? 0 : 240);
  }

  // ---------- Cliques e teclado ----------
  // Cartão de e-mail: tocar abre/fecha; "Copiar" copia o endereço e mostra "Copiado" por um instante.
  document.addEventListener('click', function (event) {
    var head = event.target.closest('.cx-toggle');
    if (head) {
      var panel = document.getElementById(head.getAttribute('aria-controls'));
      var open = head.getAttribute('aria-expanded') !== 'true';
      head.setAttribute('aria-expanded', String(open));
      if (panel) panel.setAttribute('data-open', String(open));
      return;
    }
    var btn = event.target.closest('[data-copy]');
    if (!btn) return;
    var label = btn.querySelector('span');
    var done = function () {
      btn.classList.add('done');
      label.textContent = L().ui.copied;
      clearTimeout(btn._t);
      btn._t = setTimeout(function () { btn.classList.remove('done'); label.textContent = L().ui.copy; }, 1800);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(btn.getAttribute('data-copy')).then(done, function () {});
  });

  document.addEventListener('click', function (event) {
    var langBtn = event.target.closest('[data-lang]');
    if (langBtn) return setLang(langBtn.getAttribute('data-lang'));

    if (event.target.closest('[data-theme-toggle]')) {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
      P.saveTheme(storage, next);
      return;
    }

    var tab = event.target.closest('[role="tab"]');
    if (tab) return selectTab(tab.parentElement.getAttribute('data-tab-group'), tab.getAttribute('data-tab'));

    var card = event.target.closest('.project-card');
    if (card) return openProject(card.getAttribute('data-project-id'), card);

    if (event.target.closest('[data-close]')) return closeDetail();

    var menuBtn = event.target.closest('[data-menu-toggle]');
    var bar = document.querySelector('.topbar');
    if (menuBtn) {
      var open = !bar.classList.contains('open');
      bar.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      return;
    }
    if (bar.classList.contains('open') && !event.target.closest('.nav')) closeMenu();
    var scrollLink = event.target.closest('[data-scroll]');
    if (scrollLink) {
      closeMenu();
      var target = document.getElementById(scrollLink.getAttribute('data-scroll'));
      if (target && !target.hidden) {
        event.preventDefault();
        target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    }
  });

  function closeMenu() {
    document.querySelector('.topbar').classList.remove('open');
    document.querySelector('[data-menu-toggle]').setAttribute('aria-expanded', 'false');
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Setas, Home e End trocam de aba (padrão de abas acessíveis).
  document.addEventListener('keydown', function (event) {
    var tab = event.target.closest && event.target.closest('[role="tab"]');
    if (!tab) return;
    var tabs = Array.prototype.slice.call(tab.parentElement.querySelectorAll('[role="tab"]'));
    var i = tabs.indexOf(tab);
    var next = null;
    if (event.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
    else if (event.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (event.key === 'Home') next = tabs[0];
    else if (event.key === 'End') next = tabs[tabs.length - 1];
    if (!next) return;
    event.preventDefault();
    selectTab(tab.parentElement.getAttribute('data-tab-group'), next.getAttribute('data-tab'));
  });

  // Esc e clique no fundo fecham com a mesma animação do botão.
  dialog.addEventListener('cancel', function (event) { event.preventDefault(); closeDetail(); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) closeDetail(); });

  dialog.addEventListener('close', function () {
    var id = state.openProjectId;
    state.openProjectId = null;
    var card = id && document.querySelector('.project-card[data-project-id="' + id + '"]');
    var back = card || lastCard;
    // Espera o navegador terminar de fechar a janela antes de devolver o foco ao card.
    if (back) setTimeout(function () { back.focus(); }, 0);
  });

  window.addEventListener('resize', moveAll);

  // ---------- Revelar ao rolar ----------
  if (!reduce && !preview && 'IntersectionObserver' in window) {
    root.classList.add('motion');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  }

  // ---------- Prévia do editor ----------
  if (preview) {
    window.addEventListener('message', function (event) {
      // Só o editar.html (aberto do próprio computador ou do mesmo endereço) pode mandar conteúdo.
      // Outro site que coloque esta página num iframe é ignorado.
      if (event.source !== window.parent) return;
      if (window.location.protocol !== 'file:' && event.origin !== window.location.origin) return;
      var data = event.data;
      if (!data || data.type !== 'portfolio-content' || !data.content) return;
      C = data.content;
      if (data.lang === 'pt' || data.lang === 'en') state.lang = data.lang;
      if (data.theme === 'dark' || data.theme === 'light') setTheme(data.theme);
      if (state.openProjectId && !findProject(state.openProjectId)) dialog.close();
      applyThemeColors();
      render();
      heroInstant();
    });
  }

  // ---------- Início ----------
  applyThemeColors();
  render();
  heroBase();
  if (reduce || preview) {
    heroInstant();
  } else {
    var start = function () { moveAll(); typeHero(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
    setTimeout(start, 1500); // se as fontes demorarem, começa assim mesmo (typeHero só roda uma vez)
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveAll);
})();
