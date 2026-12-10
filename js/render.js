(function (root) {
  // Cada função recebe dados do content.js e devolve um trecho de HTML (texto).
  // Todo texto passa por escapeHtml ou richText, então nada do conteúdo vira HTML por acidente.
  var isNode = typeof module !== 'undefined' && module.exports;
  var P = isNode
    ? Object.assign({}, require('./text.js'), require('./content-helpers.js'), require('./icons.js'))
    : root.Portfolio;
  var esc = P.escapeHtml;

  function tag(text, extraClass) {
    return '<span class="tag' + (extraClass ? ' ' + extraClass : '') + '">' + esc(text) + '</span>';
  }

  function renderHero(L) {
    var ill = L.hero.illustration;
    return (
      '<div class="hero-text">' +
        '<h2 class="hero-greeting">' + esc(L.hero.greeting) + '</h2>' +
        L.hero.paragraphs.map(function (p) { return '<p>' + P.richText(p) + '</p>'; }).join('') +
        '<div class="hero-actions">' +
          '<a class="btn btn-primary" href="#projects" data-scroll="projects">' + esc(L.ui.viewProjects) + '</a>' +
          '<a class="btn btn-secondary" href="#contact" data-scroll="contact">' + esc(L.ui.contactMe) + '</a>' +
        '</div>' +
      '</div>' +
      '<figure class="hero-figure"><img src="' + esc(ill.src) + '" alt="' + esc(ill.alt) + '" width="240" height="240"></figure>'
    );
  }

  // Abas acessíveis: group = "skills" ou "projects"; tabs = [{ id, label, icon }].
  function renderTabs(group, tabs, activeId) {
    return '<div class="tabs" role="tablist" data-tab-group="' + esc(group) + '">' +
      tabs.map(function (t) {
        var active = t.id === activeId;
        return '<button type="button" role="tab" class="tab" id="tab-' + esc(group) + '-' + esc(t.id) + '"' +
          ' data-tab="' + esc(t.id) + '" aria-controls="panel-' + esc(group) + '"' +
          ' aria-selected="' + active + '" tabindex="' + (active ? '0' : '-1') + '">' +
          P.icon(t.icon) + '<span>' + esc(t.label) + '</span></button>';
      }).join('') +
    '</div>';
  }

  function renderSkillPanel(skills) {
    return '<div class="skill-grid">' +
      P.visible(skills).map(function (s) {
        return '<div class="skill-card">' + P.icon(s.icon) + '<span>' + esc(s.name) + '</span></div>';
      }).join('') +
    '</div>';
  }

  function cover(project) {
    if (project.cover) {
      return '<span class="project-cover"><img src="' + esc(project.cover.src) + '" alt="' + esc(project.cover.alt) + '" loading="lazy"></span>';
    }
    return '<span class="project-cover project-cover--icon" aria-hidden="true">' + P.icon(project.icon, 36) +
      '<span class="project-cover-label">' + esc(project.title) + '</span></span>';
  }

  function projectTags(project, ui) {
    var tags = project.status === 'in-progress' ? [tag(ui.inProgress, 'tag--status')] : [];
    return tags.concat(project.tags.map(function (t) { return tag(t); })).join('');
  }

  function renderProjectCards(projects, ui) {
    return '<div class="project-grid">' +
      (function (list) {
        // O primeiro vira banner; se, depois dele, sobrar um sozinho no fim, esse também vira (sem buraco na grade).
        return list.map(function (p, i) {
          var banner = i === 0 || (i === list.length - 1 && (list.length - 1) % 2 === 1);
          return [p, banner];
        });
      })(P.visible(projects)).map(function (pair) {
        var p = pair[0];
        return '<button type="button" class="project-card' + (pair[1] ? ' project-card--banner' : '') + '" data-project-id="' + esc(p.id) + '">' +
          cover(p) +
          '<span class="project-body">' +
            '<span class="project-title">' + P.icon('folder') + '<span>' + esc(p.title) + '</span></span>' +
            '<span class="project-summary">' + esc(p.summary) + '</span>' +
            (p.result ? '<span class="project-result">' + esc(p.result) + '</span>' : '') +
            '<span class="tags">' + projectTags(p, ui) + '</span>' +
          '</span>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  function section(title, body) {
    return '<section class="detail-section"><h3>' + esc(title) + '</h3>' + body + '</section>';
  }

  function renderProjectDetail(project, ui) {
    var parts = [];
    if (project.cover) parts.push('<img class="detail-cover" src="' + esc(project.cover.src) + '" alt="' + esc(project.cover.alt) + '">');
    parts.push('<h2 class="detail-title" id="detail-title">' + P.icon('folder', 22) + '<span>' + esc(project.title) + '</span></h2>');
    parts.push('<p class="detail-summary">' + esc(project.summary) + '</p>');
    if (project.result) parts.push('<p class="project-result">' + esc(project.result) + '</p>');
    parts.push('<div class="tags">' + projectTags(project, ui) + '</div>');
    if (project.problem) parts.push(section(ui.problem, '<p>' + esc(project.problem) + '</p>'));
    if (project.solution) parts.push(section(ui.solution, '<p>' + esc(project.solution) + '</p>'));
    if (project.decisions.length) {
      parts.push(section(ui.decisions, '<ul>' + project.decisions.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join('') + '</ul>'));
    }
    if (project.stack.length) {
      parts.push(section(ui.stack, '<div class="tags">' + project.stack.map(function (s) { return tag(s); }).join('') + '</div>'));
    }
    var links = '';
    if (project.repoUrl) {
      links += '<a class="btn btn-secondary" href="' + esc(project.repoUrl) + '" target="_blank" rel="noopener">' + P.icon('github') + '<span>' + esc(ui.codeLink) + '</span></a>';
    }
    if (project.demoUrl) {
      links += '<a class="btn btn-secondary" href="' + esc(project.demoUrl) + '" target="_blank" rel="noopener">' + P.icon('external') + '<span>' + esc(ui.demoLink) + '</span></a>';
    }
    if (!project.repoUrl) links = '<p class="muted">' + esc(ui.noPublicCode) + '</p>' + links;
    parts.push('<div class="detail-links">' + links + '</div>');
    return parts.join('');
  }

  function renderExperience(items) {
    return P.visible(items).map(function (item) {
      return '<article class="exp-item">' +
        '<div class="exp-head"><h3>' + esc(item.org) + '</h3><span class="muted">' + esc(item.period) + '</span></div>' +
        '<p class="exp-role"><strong>' + esc(item.role) + '</strong>' + (item.roleDetail ? ' · ' + esc(item.roleDetail) : '') + '</p>' +
        '<ul>' + P.visible(item.bullets).map(function (b) { return '<li>' + esc(b.text) + '</li>'; }).join('') + '</ul>' +
      '</article>';
    }).join('');
  }

  function renderEducation(items) {
    return '<ul class="edu-list">' +
      P.visible(items).map(function (e) {
        return '<li class="edu-item">' +
          '<div class="edu-main">' + P.icon('book') +
            '<div><div class="edu-title">' + esc(e.title) + '</div>' +
            (e.provider ? '<div class="muted">' + esc(e.provider) + '</div>' : '') + '</div>' +
          '</div>' +
          '<div class="edu-meta">' +
            (e.period ? '<span class="muted">' + esc(e.period) + '</span>' : '') +
            (e.status ? tag(e.status) : '') +
          '</div>' +
        '</li>';
      }).join('') +
    '</ul>';
  }

  function renderContact(contact) {
    var links = P.visible(contact.links).filter(function (l) { return l.url; });
    return '<p>' + esc(contact.intro) + '</p>' +
      (links.length
        ? '<div class="contact-links">' + links.map(function (l) {
            return '<a class="btn btn-secondary" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + P.icon(l.icon) + '<span>' + esc(l.label) + '</span></a>';
          }).join('') + '</div>'
        : '');
  }

  var api = {
    renderHero: renderHero, renderTabs: renderTabs, renderSkillPanel: renderSkillPanel,
    renderProjectCards: renderProjectCards, renderProjectDetail: renderProjectDetail,
    renderExperience: renderExperience, renderEducation: renderEducation, renderContact: renderContact,
  };
  if (isNode) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
