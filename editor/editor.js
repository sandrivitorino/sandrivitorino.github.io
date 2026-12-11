// Editor visual do portfólio (editar.html).
// Lê o js/content.js, mostra campos, atualiza a prévia ao vivo e, ao salvar, grava um content.js novo.
(function () {
  var P = window.Portfolio;
  var esc = P.escapeHtml;
  var LANGS = ['pt', 'en'];
  var data = JSON.parse(JSON.stringify(window.PORTFOLIO_CONTENT));

  var form = document.getElementById('form');
  var iframe = document.getElementById('preview');
  var saveBtn = document.getElementById('save');
  var statusEl = document.getElementById('status');
  var problemsEl = document.getElementById('problems');
  var gallery = document.getElementById('gallery');

  var bindings = [];
  var problems = [];
  var dirty = false;
  var dirHandle = null;
  var lastSaveNote = null;
  var preview = { lang: 'pt', theme: 'dark' };

  // Cores originais do design, para o botão "restaurar padrão".
  var DEFAULT_THEME = {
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
  };
  var THEME_LABELS = {
    bg: 'Fundo da página', text: 'Texto', strong: 'Títulos e destaques', muted: 'Texto apagado',
    glass: 'Vidro', glassStrong: 'Vidro forte (aba ativa, etiquetas)', glassBorder: 'Borda do vidro', glassHighlight: 'Brilho no topo do vidro',
    shadow: 'Sombra', blobA: 'Mancha de fundo 1', blobB: 'Mancha de fundo 2', blobC: 'Mancha de fundo 3',
    btnBg: 'Botão principal: fundo', btnText: 'Botão principal: texto', blur: 'Desfoque do vidro',
  };

  // ---------- Caminhos dentro do conteúdo ----------
  function get(obj, path) {
    return path.reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  function set(obj, path, value) {
    var parent = get(obj, path.slice(0, -1));
    var key = path[path.length - 1];
    if (value === undefined) delete parent[key]; else parent[key] = value;
  }
  // ['pt','projects',0,'title'] -> 'pt.projects[0].title' (mesmo formato das mensagens de problema)
  function where(path) {
    return path.reduce(function (s, k) { return typeof k === 'number' ? s + '[' + k + ']' : (s ? s + '.' + k : k); }, '');
  }
  function both(sub) { return LANGS.map(function (l) { return [l].concat(sub); }); }

  // ---------- Campos ----------
  function bind(paths, opts) {
    bindings.push({ paths: paths, opts: opts || {} });
    return bindings.length - 1;
  }

  function whereAttrs(paths) {
    return ' data-where="' + esc(where(paths[0])) + '"' + (paths[1] ? ' data-where-en="' + esc(where(paths[1])) + '"' : '');
  }

  function input(paths, opts) {
    opts = opts || {};
    var value = get(data, paths[0]);
    if (opts.csv) value = (value || []).join(', ');
    if (opts.cover) value = value ? value.src : '';
    if (value == null) value = '';
    var id = bind(paths, opts);
    var attrs = ' data-bind="' + id + '"' + whereAttrs(paths) +
      (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : '') +
      (opts.rerender ? ' data-rerender' : '') + (opts.label ? ' aria-label="' + esc(opts.label) + '"' : '');
    if (opts.multi) return '<textarea rows="' + (opts.rows || 3) + '"' + attrs + '>' + esc(value) + '</textarea>';
    return '<input type="text"' + attrs + ' value="' + esc(value) + '">';
  }

  function pair(label, sub, opts) {
    return '<div class="row"><div class="label">' + esc(label) + '</div><div class="pair">' +
      LANGS.map(function (l) {
        return '<div><div class="lang">' + l.toUpperCase() + '</div>' +
          input([[l].concat(sub)], Object.assign({ label: label + ' (' + l.toUpperCase() + ')' }, opts)) + '</div>';
      }).join('') + '</div></div>';
  }

  function shared(label, sub, opts) {
    return '<div class="row"><label>' + esc(label) + input(both(sub), Object.assign({ label: label }, opts)) + '</label></div>';
  }

  function checkbox(label, sub, opts) {
    opts = Object.assign({ checkbox: true }, opts);
    var checked = get(data, ['pt'].concat(sub)) === true;
    var id = bind(both(sub), opts);
    return '<label class="check"><input type="checkbox" data-bind="' + id + '"' + whereAttrs(both(sub)) + (checked ? ' checked' : '') + '> ' + esc(label) + '</label>';
  }

  function hidden(sub) { return checkbox('Oculto (pendente)', sub.concat('pending'), { pending: true }); }

  function select(label, sub, options, opts) {
    var value = get(data, ['pt'].concat(sub));
    var id = bind(both(sub), opts);
    return '<div class="row"><label>' + esc(label) + '<select data-bind="' + id + '"' + whereAttrs(both(sub)) + '>' +
      options.map(function (o) {
        return '<option value="' + esc(o[0]) + '"' + ((value == null ? '' : value) === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
      }).join('') + '</select></label></div>';
  }

  function iconPick(sub) {
    var name = get(data, ['pt'].concat(sub));
    return '<button type="button" class="icon-pick" title="Trocar ícone (' + esc(name) + ')" aria-label="Trocar ícone" data-icon-pick=\'' + esc(JSON.stringify(sub)) + '\'>' + P.icon(name, 16) + '</button>';
  }

  function ops(sub, i, length) {
    var list = esc(JSON.stringify(sub));
    return '<span class="tools">' +
      '<button type="button" class="btn btn-small" data-op="up" data-list=\'' + list + '\' data-i="' + i + '" aria-label="Subir"' + (i === 0 ? ' disabled' : '') + '>↑</button>' +
      '<button type="button" class="btn btn-small" data-op="down" data-list=\'' + list + '\' data-i="' + i + '" aria-label="Descer"' + (i === length - 1 ? ' disabled' : '') + '>↓</button>' +
      '<button type="button" class="btn btn-small btn-danger" data-op="del" data-list=\'' + list + '\' data-i="' + i + '" aria-label="Remover">✕</button>' +
    '</span>';
  }

  function addButton(label, kind, sub) {
    return '<button type="button" class="btn add" data-add="' + kind + '" data-list=\'' + esc(JSON.stringify(sub)) + '\'>+ ' + esc(label) + '</button>';
  }

  function sec(key, title, body) {
    return '<details class="sec" data-key="' + key + '"><summary>' + esc(title) + '</summary><div class="sec-body">' + body + '</div></details>';
  }

  function item(key, title, tools, body) {
    return '<details class="item" data-key="' + esc(key) + '"><summary><span class="grow">' + esc(title || '(sem nome)') + '</span>' + tools + '</summary><div class="item-body">' + body + '</div></details>';
  }

  // ---------- Itens novos (criados nos dois idiomas) ----------
  var TEMPLATES = {
    skill: function () { return { name: '', icon: 'sparkle' }; },
    project: function (seed) {
      return {
        id: seed, kind: 'project', featured: false, status: null, title: '', summary: '', result: null,
        tags: [], icon: 'folder', cover: null, problem: null, solution: null, decisions: [], stack: [], repoUrl: null, demoUrl: null,
      };
    },
    decision: function () { return ''; },
    experience: function () { return { org: '', role: '', roleDetail: null, period: '', bullets: [] }; },
    bullet: function () { return { text: '' }; },
    education: function () { return { title: '', provider: null, period: null, status: null }; },
    link: function () { return { label: '', hint: '', url: '', icon: 'globe' }; },
  };

  // ---------- Seções ----------
  function heroSection() {
    return sec('hero', 'Apresentação',
      '<p class="hint">Para destacar palavras, coloque-as entre duas estrelas: <code>**Java e Spring Boot**</code>.</p>' +
      pair('Saudação (é digitada na tela)', ['hero', 'greeting']) +
      pair('O que você faz (linha logo abaixo do nome)', ['hero', 'tagline']) +
      pair('1º parágrafo (aparece fixo)', ['hero', 'paragraphs', 0], { multi: true, rows: 4 }) +
      pair('2º parágrafo (é escrito na tela)', ['hero', 'paragraphs', 1], { multi: true, rows: 5 }) +
      pair('Descrição do bonequinho (para leitores de tela)', ['hero', 'illustration', 'alt']));
  }

  function skillsSection() {
    var body = ['backend', 'frontend', 'tools', 'languages'].map(function (tab) {
      var list = data.pt.skills[tab];
      var sub = ['skills', tab];
      return '<div class="row"><div class="label">' + esc(data.pt.ui.tabs.skills[tab]) + '</div>' +
        list.map(function (s, i) {
          return '<div class="line">' + iconPick(sub.concat(i, 'icon')) +
            input([['pt'].concat(sub, i, 'name')], { placeholder: 'Nome (PT)', label: 'Nome em português' }) +
            input([['en'].concat(sub, i, 'name')], { placeholder: 'Name (EN)', label: 'Nome em inglês' }) +
            checkbox('oculto', sub.concat(i, 'pending'), { pending: true }) +
            ops(sub, i, list.length) + '</div>';
        }).join('') +
        addButton('Adicionar skill', 'skill', sub) + '</div>';
    }).join('');
    return sec('skills', 'Skills', '<p class="hint">"Oculto" esconde a skill do site (ex.: algo que você ainda vai confirmar).</p>' + body);
  }

  function projectsSection() {
    var list = data.pt.projects;
    var body = list.map(function (p, i) {
      var s = ['projects', i];
      var decisions = p.decisions.map(function (d, j) {
        return '<div class="line" style="align-items:flex-start">' +
          '<div style="flex:1">' + pair('Decisão ' + (j + 1), s.concat('decisions', j), { multi: true, rows: 2 }) + '</div>' +
          ops(s.concat('decisions'), j, p.decisions.length) + '</div>';
      }).join('');
      var body =
        shared('Identificador (único, sem espaços)', s.concat('id'), { rerender: true }) +
        '<div class="row">' + checkbox('Destaque (aparece na aba Destaques)', s.concat('featured')) + hidden(s) + '</div>' +
        select('Tipo', s.concat('kind'), [['project', 'Projeto'], ['study', 'Estudo']]) +
        select('Situação', s.concat('status'), [['', 'Pronto'], ['in-progress', 'Em construção']], { nullable: true }) +
        pair('Título', s.concat('title'), { rerender: true }) +
        pair('Resumo (no card)', s.concat('summary'), { multi: true, rows: 3 }) +
        pair('Resultado (opcional)', s.concat('result'), { nullable: true }) +
        shared('Etiquetas do card (separe com vírgula)', s.concat('tags'), { csv: true }) +
        '<div class="row"><div class="label">Ícone (aparece quando não há capa)</div>' + iconPick(s.concat('icon')) + '</div>' +
        shared('Capa: caminho da imagem (ex.: assets/img/projeto/tela.png). Vazio = sem capa', s.concat('cover'), { cover: true, rerender: true, placeholder: 'assets/img/...' }) +
        (p.cover ? pair('Descrição da capa (para leitores de tela)', s.concat('cover', 'alt')) : '') +
        pair('Problema (opcional)', s.concat('problem'), { multi: true, rows: 3, nullable: true }) +
        pair('Solução (opcional)', s.concat('solution'), { multi: true, rows: 4, nullable: true }) +
        '<div class="row"><div class="label">Decisões técnicas</div>' + decisions + addButton('Adicionar decisão', 'decision', s.concat('decisions')) + '</div>' +
        shared('Tecnologias (separe com vírgula)', s.concat('stack'), { csv: true }) +
        shared('Link do código (vazio = repositório privado)', s.concat('repoUrl'), { nullable: true, placeholder: 'https://github.com/...' }) +
        shared('Link da versão online (opcional)', s.concat('demoUrl'), { nullable: true, placeholder: 'https://...' });
      return item('proj-' + i, p.title, ops(['projects'], i, list.length), body);
    }).join('');
    return sec('projects', 'Projetos', '<p class="hint">O primeiro projeto de cada aba aparece grande (banner). Use ↑ ↓ para mudar a ordem.</p>' +
      body + addButton('Adicionar projeto', 'project', ['projects']));
  }

  function experienceSection() {
    var list = data.pt.experience;
    var body = list.map(function (e, i) {
      var s = ['experience', i];
      var bullets = e.bullets.map(function (b, j) {
        return '<div class="line" style="align-items:flex-start"><div style="flex:1">' +
          pair('Tópico ' + (j + 1), s.concat('bullets', j, 'text'), { multi: true, rows: 2 }) +
          hidden(s.concat('bullets', j)) + '</div>' + ops(s.concat('bullets'), j, e.bullets.length) + '</div>';
      }).join('');
      return item('exp-' + i, e.org, ops(['experience'], i, list.length),
        pair('Empresa / órgão', s.concat('org'), { rerender: true }) +
        pair('Cargo', s.concat('role')) +
        pair('Complemento do cargo (opcional)', s.concat('roleDetail'), { nullable: true }) +
        pair('Período', s.concat('period')) +
        '<div class="row">' + hidden(s) + '</div>' +
        '<div class="row"><div class="label">Tópicos</div>' + bullets + addButton('Adicionar tópico', 'bullet', s.concat('bullets')) + '</div>');
    }).join('');
    return sec('experience', 'Experiência', body + addButton('Adicionar experiência', 'experience', ['experience']));
  }

  function educationSection() {
    var list = data.pt.education;
    var body = list.map(function (e, i) {
      var s = ['education', i];
      return item('edu-' + i, e.title, ops(['education'], i, list.length),
        pair('Curso', s.concat('title'), { rerender: true }) +
        pair('Instituição / professor (opcional)', s.concat('provider'), { nullable: true }) +
        pair('Período (opcional)', s.concat('period'), { nullable: true }) +
        pair('Situação (opcional)', s.concat('status'), { nullable: true }) +
        '<div class="row">' + hidden(s) + '</div>');
    }).join('');
    return sec('education', 'Formação e cursos', body + addButton('Adicionar curso', 'education', ['education']));
  }

  function contactSection() {
    var list = data.pt.contact.links;
    var links = list.map(function (l, i) {
      var s = ['contact', 'links', i];
      return item('link-' + i, l.label, ops(['contact', 'links'], i, list.length),
        pair('Nome do botão', s.concat('label'), { rerender: true }) +
        pair('Frase curta abaixo do nome (ex.: Vamos nos conectar)', s.concat('hint')) +
        shared('Endereço (https://... ou mailto:seu@email)', s.concat('url'), { placeholder: 'https://' }) +
        '<div class="row"><div class="label">Ícone</div>' + iconPick(s.concat('icon')) + ' ' + hidden(s) + '</div>');
    }).join('');
    return sec('contact', 'Contato',
      pair('Texto do contato', ['contact', 'intro'], { multi: true, rows: 4 }) +
      '<div class="row"><div class="label">Botões de contato</div>' + links + addButton('Adicionar botão', 'link', ['contact', 'links']) + '</div>');
  }

  // ---------- Cores ----------
  var COLOR = /#([0-9a-f]{6}|[0-9a-f]{3})\b|rgba?\(([^)]*)\)/i;

  function parseColor(value) {
    var m = COLOR.exec(value || '');
    if (!m) return null;
    var r, g, b, a = 1;
    if (m[1]) {
      var hex = m[1].length === 3 ? m[1].replace(/./g, '$&$&') : m[1];
      r = parseInt(hex.slice(0, 2), 16); g = parseInt(hex.slice(2, 4), 16); b = parseInt(hex.slice(4, 6), 16);
    } else {
      var parts = m[2].split(',').map(function (x) { return parseFloat(x); });
      r = parts[0]; g = parts[1]; b = parts[2]; a = parts.length > 3 ? parts[3] : 1;
    }
    return { token: m[0], r: r, g: g, b: b, a: a };
  }

  function toHex(c) { return '#' + [c.r, c.g, c.b].map(function (n) { return ('0' + Math.round(n).toString(16)).slice(-2); }).join(''); }

  function colorRow(mode, key) {
    var value = data.theme[mode][key];
    if (key === 'blur') {
      var px = parseFloat(value) || 0;
      return '<div class="color-row"><label for="c-' + mode + key + '">' + esc(THEME_LABELS[key]) + '</label><span></span>' +
        '<input id="c-' + mode + key + '" type="range" min="0" max="40" step="1" value="' + px + '" data-theme-mode="' + mode + '" data-theme-key="blur">' +
        '<output>' + esc(value) + '</output></div>';
    }
    var c = parseColor(value) || { r: 0, g: 0, b: 0, a: 1 };
    return '<div class="color-row" data-where="theme.' + mode + '.' + key + '"><label>' + esc(THEME_LABELS[key]) + '</label>' +
      '<input type="color" value="' + toHex(c) + '" aria-label="' + esc(THEME_LABELS[key]) + ': cor" data-theme-mode="' + mode + '" data-theme-key="' + key + '" data-part="rgb">' +
      '<input type="range" min="0" max="1" step="0.01" value="' + c.a + '" aria-label="' + esc(THEME_LABELS[key]) + ': transparência" data-theme-mode="' + mode + '" data-theme-key="' + key + '" data-part="alpha">' +
      '<output>' + Math.round(c.a * 100) + '%</output></div>';
  }

  function themeSection() {
    var body = [['dark', 'Modo escuro'], ['light', 'Modo claro']].map(function (m) {
      return '<div class="row"><div class="label">' + m[1] + '</div>' +
        P.THEME_KEYS.map(function (k) { return colorRow(m[0], k); }).join('') +
        '<button type="button" class="btn add" data-restore="' + m[0] + '">Restaurar padrão do ' + m[1].toLowerCase() + '</button></div>';
    }).join('');
    var glassId = bind([['meta', 'heroGlass']], { checkbox: true });
    var glass = '<div class="row"><label class="check"><input type="checkbox" data-bind="' + glassId + '"' +
      (data.meta.heroGlass === true ? ' checked' : '') + '> Apresentação dentro do cartão de vidro (como era antes)</label></div>';
    var commentsId = bind([['meta', 'codeComments']], { checkbox: true });
    glass += '<div class="row"><label class="check"><input type="checkbox" data-bind="' + commentsId + '"' +
      (data.meta.codeComments !== false ? ' checked' : '') + '> Comentários de código acima dos títulos (// skills, // projects…)</label></div>';
    return sec('theme', 'Cores e sombras', glass +
      '<p class="hint">A barrinha ao lado de cada cor controla a transparência (100% = cor cheia). Use "Escuro / Claro" acima da prévia para ver cada modo.</p>' + body);
  }

  function updateThemeValue(el) {
    var mode = el.getAttribute('data-theme-mode'), key = el.getAttribute('data-theme-key');
    var row = el.closest('.color-row');
    if (key === 'blur') {
      data.theme[mode].blur = el.value + 'px';
      row.querySelector('output').textContent = el.value + 'px';
      return;
    }
    var old = data.theme[mode][key];
    var c = parseColor(old) || { token: '', a: 1 };
    var rgbInput = row.querySelector('[data-part="rgb"]');
    var alpha = parseFloat(row.querySelector('[data-part="alpha"]').value);
    var hex = rgbInput.value;
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    var token = alpha >= 1 ? hex : 'rgba(' + r + ',' + g + ',' + b + ',' + String(Math.round(alpha * 100) / 100).replace(/^0\./, '.') + ')';
    data.theme[mode][key] = c.token ? old.replace(c.token, token) : token;
    row.querySelector('output').textContent = Math.round(alpha * 100) + '%';
  }

  // ---------- Avançado: textos da interface ----------
  function advancedSection() {
    var rows = [];
    (function walk(node, sub) {
      Object.keys(node).forEach(function (k) {
        if (typeof node[k] === 'string') rows.push(pair(sub.concat(k).slice(1).join(' › '), sub.concat(k)));
        else if (node[k] && typeof node[k] === 'object') walk(node[k], sub.concat(k));
      });
    })(data.pt.ui, ['ui']);
    return sec('advanced', 'Avançado: textos dos botões e títulos',
      '<div class="row"><label>Seu nome (título da aba do navegador)' + input([['meta', 'name']]) + '</label></div>' + rows.join(''));
  }

  // ---------- Montagem ----------
  function renderForm() {
    var open = {};
    form.querySelectorAll('details[open]').forEach(function (d) { open[d.getAttribute('data-key')] = true; });
    var scroll = form.parentElement.scrollTop;
    bindings = [];
    form.innerHTML = heroSection() + skillsSection() + projectsSection() + experienceSection() +
      educationSection() + contactSection() + themeSection() + advancedSection();
    form.querySelectorAll('details').forEach(function (d) { if (open[d.getAttribute('data-key')]) d.open = true; });
    form.parentElement.scrollTop = scroll;
    refresh();
  }

  function apply(b, raw) {
    var o = b.opts, v = raw;
    if (o.checkbox) v = o.pending ? (raw ? true : undefined) : !!raw;
    else if (o.csv) v = raw.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
    else if (o.nullable && String(raw).trim() === '') v = null;
    if (o.cover) {
      var src = raw.trim();
      b.paths.forEach(function (p) {
        var cur = get(data, p);
        if (!src) set(data, p, null);
        else if (!cur) set(data, p, { src: src, alt: '' });
        else cur.src = src;
      });
      return;
    }
    b.paths.forEach(function (p) { set(data, p, Array.isArray(v) ? v.slice() : v); });
  }

  function changed() {
    dirty = true;
    lastSaveNote = null;
    refresh();
    schedulePreview();
  }

  // ---------- Validação e status ----------
  function findField(path) {
    if (!path) return null;
    var el = form.querySelector('[data-where="' + path + '"]') || form.querySelector('[data-where-en="' + path + '"]');
    if (el) return el;
    // Mensagens que não dizem o idioma (ex.: "PT e EN estão diferentes em: projects[2].result").
    if (!/^(pt|en|theme|meta)[.[]/.test(path)) return findField('pt.' + path) || findField('en.' + path);
    var all = form.querySelectorAll('[data-where],[data-where-en]');
    for (var i = 0; i < all.length; i++) {
      var w = all[i].getAttribute('data-where') || '', we = all[i].getAttribute('data-where-en') || '';
      if (w.indexOf(path + '.') === 0 || w.indexOf(path + '[') === 0 || we.indexOf(path + '.') === 0) return all[i];
    }
    return null;
  }

  function pathOf(message) {
    var i = message.lastIndexOf(': ');
    return i === -1 ? '' : message.slice(i + 2).trim();
  }

  function goTo(path) {
    var el = findField(path);
    if (!el) return;
    var d = el.closest('details');
    while (d) { d.open = true; d = d.parentElement && d.parentElement.closest('details'); }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (el.focus) el.focus({ preventScroll: true });
  }

  function listHtml(items) {
    return '<ul>' + items.map(function (msg) {
      return '<li><button type="button" data-goto="' + esc(pathOf(msg)) + '">' + esc(msg) + '</button></li>';
    }).join('') + '</ul>';
  }

  function refresh() {
    problems = P.validateContent(data);
    form.querySelectorAll('.invalid').forEach(function (el) { el.classList.remove('invalid'); });
    problems.forEach(function (msg) { var el = findField(pathOf(msg)); if (el && el.tagName !== 'DIV') el.classList.add('invalid'); });

    var pending = P.findPending(data).filter(function (p) { return p.indexOf('pt.') === 0; });
    if (problems.length) {
      problemsEl.hidden = false;
      problemsEl.innerHTML = '<strong>Corrija antes de salvar (' + problems.length + ')</strong>' + listHtml(problems);
    } else {
      problemsEl.hidden = true;
      problemsEl.innerHTML = '';
    }
    saveBtn.disabled = problems.length > 0;

    var parts = [];
    if (problems.length) parts.push('<span class="bad">' + problems.length + ' problema(s) para corrigir</span>');
    else if (lastSaveNote) parts.push(lastSaveNote);
    else if (dirty) parts.push('<span class="warn">Alterações ainda não salvas</span>');
    else parts.push('<span class="ok">Nenhuma alteração</span>');
    parts.push(pending.length
      ? '<span class="warn">Publicação bloqueada: ' + pending.length + ' item(ns) oculto(s) (pendente). Complete ou remova para publicar.</span>'
      : '<span class="ok">Pronto para publicar</span>');
    var html = parts.join(' · ');
    if (statusEl.innerHTML !== html) statusEl.innerHTML = html; // evita repetir o aviso para leitores de tela
  }

  // ---------- Prévia ----------
  var previewTimer = null;
  function sendPreview() {
    if (!iframe.contentWindow) return;
    iframe.contentWindow.postMessage({ type: 'portfolio-content', content: data, lang: preview.lang, theme: preview.theme }, '*');
  }
  function schedulePreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(sendPreview, 150);
  }
  iframe.addEventListener('load', sendPreview);

  // ---------- Galeria de ícones ----------
  var galleryCallback = null;
  function openGallery(current, cb) {
    galleryCallback = cb;
    document.getElementById('gallery-grid').innerHTML = P.ICON_NAMES.map(function (n) {
      return '<button type="button" data-icon="' + n + '" aria-pressed="' + (n === current) + '">' + P.icon(n, 20) + '<span>' + n + '</span></button>';
    }).join('');
    gallery.showModal();
  }
  gallery.addEventListener('click', function (e) {
    var b = e.target.closest('[data-icon]');
    if (b && galleryCallback) { galleryCallback(b.getAttribute('data-icon')); gallery.close(); return; }
    if (e.target.closest('[data-gallery-close]') || e.target === gallery) gallery.close();
  });

  // ---------- Salvar ----------
  function download(text) {
    var blob = new Blob([text], { type: 'text/javascript' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'content.js';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    dirty = false;
    lastSaveNote = '<span class="ok">Arquivo baixado.</span> Coloque-o na pasta <b>js</b> do portfólio, substituindo o antigo. ' +
      '<span class="warn">O nome tem que ser exatamente content.js: se o navegador baixou como "content (1).js", renomeie antes.</span>';
    refresh();
  }

  // Confere o nome EXATO de cada imagem (maiúsculas incluídas): o Windows aceita "foto.jpg" para "foto.JPG",
  // mas o site publicado não, e a imagem sumiria.
  async function namesIn(dir) {
    var names = [];
    for await (var name of dir.keys()) names.push(name);
    return names;
  }
  async function missingFiles(paths) {
    var missing = [];
    for (var i = 0; i < paths.length; i++) {
      var parts = paths[i].split('/');
      var h = dirHandle, ok = true;
      try {
        for (var k = 0; k < parts.length && ok; k++) {
          if ((await namesIn(h)).indexOf(parts[k]) === -1) ok = false;
          else if (k < parts.length - 1) h = await h.getDirectoryHandle(parts[k]);
        }
      } catch (e) { ok = false; }
      if (!ok) missing.push(paths[i]);
    }
    return missing;
  }

  async function save() {
    refresh();
    if (problems.length) return;
    var text = P.serializeContent(data);
    if (!window.showDirectoryPicker) return download(text);
    try {
      if (!dirHandle) dirHandle = await window.showDirectoryPicker({ id: 'portfolio', mode: 'readwrite' });
      if (dirHandle.requestPermission && (await dirHandle.requestPermission({ mode: 'readwrite' })) !== 'granted') {
        dirHandle = null;
        return;
      }
      var file;
      try {
        await dirHandle.getFileHandle('index.html');
        file = await (await dirHandle.getDirectoryHandle('js')).getFileHandle('content.js');
      } catch (e) {
        dirHandle = null;
        lastSaveNote = '<span class="bad">Essa não é a pasta do portfólio.</span> Escolha a pasta que tem o index.html e a pasta js.';
        refresh();
        return;
      }
      var missing = await missingFiles(P.coverPaths(data));
      if (missing.length) {
        lastSaveNote = '<span class="bad">Não salvei: imagem não encontrada com esse nome exato (confira maiúsculas e minúsculas): ' +
          esc(missing.join(', ')) + '</span>';
        refresh();
        return;
      }
      var w = await file.createWritable();
      await w.write(text);
      await w.close();
      dirty = false;
      lastSaveNote = '<span class="ok">Salvo em js/content.js.</span> Agora envie esse arquivo ao GitHub (veja o README).';
      refresh();
    } catch (e) {
      if (e && e.name === 'AbortError') return; // fechou a janela de escolher pasta
      download(text);
    }
  }

  // ---------- Eventos ----------
  form.addEventListener('input', function (e) {
    var t = e.target;
    if (t.hasAttribute('data-theme-key')) { updateThemeValue(t); changed(); return; }
    var b = bindings[t.getAttribute('data-bind')];
    if (!b) return;
    apply(b, t.type === 'checkbox' ? t.checked : t.value);
    changed();
  });

  form.addEventListener('change', function (e) {
    if (e.target.hasAttribute('data-rerender') || e.target.tagName === 'SELECT' || e.target.type === 'checkbox') renderForm();
  });

  form.addEventListener('click', function (e) {
    var t = e.target;

    var pick = t.closest('[data-icon-pick]');
    if (pick) {
      e.preventDefault();
      var sub = JSON.parse(pick.getAttribute('data-icon-pick'));
      openGallery(get(data, ['pt'].concat(sub)), function (name) {
        both(sub).forEach(function (p) { set(data, p, name); });
        renderForm(); changed();
      });
      return;
    }

    var op = t.closest('[data-op]');
    if (op) {
      e.preventDefault(); // não abre/fecha o item ao clicar nos botões do título
      var list = JSON.parse(op.getAttribute('data-list'));
      var i = Number(op.getAttribute('data-i'));
      var kind = op.getAttribute('data-op');
      if (kind === 'del' && !window.confirm('Remover este item? (dá para desfazer fechando o editor sem salvar)')) return;
      LANGS.forEach(function (l) {
        var arr = get(data, [l].concat(list));
        if (kind === 'del') arr.splice(i, 1);
        else {
          var j = kind === 'up' ? i - 1 : i + 1;
          if (j < 0 || j >= arr.length) return;
          var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
        }
      });
      renderForm(); changed();
      return;
    }

    var add = t.closest('[data-add]');
    if (add) {
      var target = JSON.parse(add.getAttribute('data-list'));
      var kindAdd = add.getAttribute('data-add');
      var seed = 'novo-projeto-' + Date.now().toString(36);
      LANGS.forEach(function (l) { get(data, [l].concat(target)).push(TEMPLATES[kindAdd](seed)); });
      renderForm(); changed();
      var fresh = form.querySelectorAll('[data-where^="' + where(['pt'].concat(target)) + '["]');
      if (fresh.length) goTo(fresh[fresh.length - 1].getAttribute('data-where'));
      return;
    }

    var restore = t.closest('[data-restore]');
    if (restore) {
      var mode = restore.getAttribute('data-restore');
      data.theme[mode] = JSON.parse(JSON.stringify(DEFAULT_THEME[mode]));
      renderForm(); changed();
    }
  });

  problemsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-goto]');
    if (b) goTo(b.getAttribute('data-goto'));
  });

  document.querySelectorAll('[data-preview-lang]').forEach(function (b) {
    b.addEventListener('click', function () {
      preview.lang = b.getAttribute('data-preview-lang');
      document.querySelectorAll('[data-preview-lang]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      sendPreview();
    });
  });
  document.querySelectorAll('[data-preview-theme]').forEach(function (b) {
    b.addEventListener('click', function () {
      preview.theme = b.getAttribute('data-preview-theme');
      document.querySelectorAll('[data-preview-theme]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      sendPreview();
    });
  });

  saveBtn.addEventListener('click', save);
  window.addEventListener('beforeunload', function (e) {
    if (dirty) { e.preventDefault(); e.returnValue = ''; }
  });

  renderForm();
})();
