// Monta a página a partir do content.js e liga os cliques e o teclado.
(function () {
  var P = window.Portfolio;
  var C = window.PORTFOLIO_CONTENT;
  var storage = null;
  try { storage = window.localStorage; } catch (e) { storage = null; }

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

  // Só oferece abas que têm algum item visível.
  function skillTabs(ui) {
    return SKILL_TABS
      .filter(function (t) { return P.visible(L().skills[t.id]).length > 0; })
      .map(function (t) { return { id: t.id, icon: t.icon, label: ui.tabs.skills[t.id] }; });
  }
  function projectTabs(ui) {
    return PROJECT_TABS
      .filter(function (t) { return P.projectsForTab(L().projects, t.id).length > 0; })
      .map(function (t) { return { id: t.id, icon: t.icon, label: ui.tabs.projects[t.id] }; });
  }

  function findProject(id) {
    return L().projects.filter(function (p) { return p.id === id; })[0] || null;
  }

  function render() {
    var lang = L();
    var ui = lang.ui;

    document.documentElement.lang = P.htmlLang(state.lang);
    document.title = C.meta.name + ' · ' + ui.title;
    document.querySelectorAll('[data-ui]').forEach(function (el) { el.textContent = ui[el.getAttribute('data-ui')]; });
    document.querySelectorAll('.lang-switch').forEach(function (el) { el.setAttribute('aria-label', ui.languageLabel); });
    document.querySelectorAll('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === state.lang));
    });

    mount('hero').innerHTML = P.renderHero(lang);

    var sTabs = skillTabs(ui);
    if (!sTabs.some(function (t) { return t.id === state.skillsTab; }) && sTabs.length) state.skillsTab = sTabs[0].id;
    mount('skills-tabs').innerHTML = P.renderTabs('skills', sTabs, state.skillsTab);
    mount('skills-panel').innerHTML = P.renderSkillPanel(lang.skills[state.skillsTab] || []);
    mount('skills-panel').setAttribute('aria-labelledby', 'tab-skills-' + state.skillsTab);
    document.getElementById('skills').hidden = sTabs.length === 0;

    var pTabs = projectTabs(ui);
    if (!pTabs.some(function (t) { return t.id === state.projectsTab; }) && pTabs.length) state.projectsTab = pTabs[0].id;
    mount('projects-tabs').innerHTML = P.renderTabs('projects', pTabs, state.projectsTab);
    mount('projects-panel').innerHTML = P.renderProjectCards(P.projectsForTab(lang.projects, state.projectsTab), ui);
    mount('projects-panel').setAttribute('aria-labelledby', 'tab-projects-' + state.projectsTab);
    document.getElementById('projects').hidden = pTabs.length === 0;

    mount('experience').innerHTML = P.renderExperience(lang.experience);
    document.getElementById('experience').hidden = P.visible(lang.experience).length === 0;
    mount('education').innerHTML = P.renderEducation(lang.education);
    document.getElementById('education').hidden = P.visible(lang.education).length === 0;
    mount('contact').innerHTML = P.renderContact(lang.contact);

    // O detalhe aberto acompanha a troca de idioma.
    var project = state.openProjectId && findProject(state.openProjectId);
    if (project) mount('detail').innerHTML = P.renderProjectDetail(project, ui);
  }

  function setLang(lang) {
    if (lang === state.lang) return;
    state.lang = lang;
    P.saveLanguage(storage, lang);
    render();
  }

  function selectTab(group, id) {
    if (group === 'skills') state.skillsTab = id; else state.projectsTab = id;
    render();
    var tab = document.getElementById('tab-' + group + '-' + id);
    if (tab) tab.focus();
  }

  function openProject(id, card) {
    if (!findProject(id)) return;
    state.openProjectId = id;
    lastCard = card || null;
    render();
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  document.addEventListener('click', function (event) {
    var langBtn = event.target.closest('[data-lang]');
    if (langBtn) return setLang(langBtn.getAttribute('data-lang'));

    var tab = event.target.closest('[role="tab"]');
    if (tab) return selectTab(tab.parentElement.getAttribute('data-tab-group'), tab.getAttribute('data-tab'));

    var card = event.target.closest('.project-card');
    if (card) return openProject(card.getAttribute('data-project-id'), card);

    if (event.target.closest('[data-close]')) return dialog.close();

    var scrollLink = event.target.closest('[data-scroll]');
    if (scrollLink) {
      var target = document.getElementById(scrollLink.getAttribute('data-scroll'));
      if (target && !target.hidden) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });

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

  // Clique fora da caixa (no fundo escuro) fecha o detalhe.
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', function () {
    var id = state.openProjectId;
    state.openProjectId = null;
    var card = id && document.querySelector('.project-card[data-project-id="' + id + '"]');
    var back = card || lastCard;
    // Espera o navegador terminar de fechar a janela antes de devolver o foco ao card.
    if (back) setTimeout(function () { back.focus(); }, 0);
  });

  render();
})();
