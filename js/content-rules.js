(function (root) {
  // Regras que todo conteúdo precisa cumprir, hoje e depois de qualquer edição.
  // Usadas pelos testes, pelo "npm run check" e pelo editar.html antes de salvar.
  var helpers = (typeof module !== 'undefined' && module.exports) ? require('./content-helpers.js') : root.Portfolio;
  var themeKeys = function () {
    if (typeof module !== 'undefined' && module.exports) return require('./theme.js').THEME_KEYS;
    return root.Portfolio.THEME_KEYS;
  };

  // TODO só em maiúsculas e como palavra inteira ("todo dia" e "TODOS" são texto normal).
  var PLACEHOLDER = /\bTODO\b|\[N\]|\b[Ll]orem\b/;
  var LINK = /^(https:\/\/|mailto:)\S+$/;

  function isBlank(value) { return typeof value !== 'string' || value.trim() === ''; }

  function validateContent(content) {
    var problems = [];
    function need(obj, field, where) { if (isBlank(obj && obj[field])) problems.push('Campo vazio: ' + where + '.' + field); }
    function link(value, where, required) {
      if (value === null || value === undefined || value === '') { if (required) problems.push('Link vazio: ' + where); return; }
      if (!LINK.test(value)) problems.push('Link precisa começar com https:// : ' + where);
    }

    if (!content || !content.pt || !content.en) return ['O conteúdo precisa ter as partes pt e en'];
    helpers.sameShape(content.pt, content.en).forEach(function (p) {
      problems.push('PT e EN estão diferentes em: ' + p);
    });

    ['pt', 'en'].forEach(function (lang) {
      var c = content[lang], seen = {};
      need(c.hero, 'greeting', lang + '.hero');
      if (c.hero && c.hero.illustration) need(c.hero.illustration, 'alt', lang + '.hero.illustration');
      (c.hero && c.hero.paragraphs || []).forEach(function (p, i) { if (isBlank(p)) problems.push('Campo vazio: ' + lang + '.hero.paragraphs[' + i + ']'); });
      (function walkUi(node, at) {
        Object.keys(node || {}).forEach(function (k) {
          if (typeof node[k] === 'string') { if (isBlank(node[k])) problems.push('Campo vazio: ' + at + '.' + k); }
          else if (node[k] && typeof node[k] === 'object') walkUi(node[k], at + '.' + k);
        });
      })(c.ui, lang + '.ui');
      Object.keys(c.skills || {}).forEach(function (tab) {
        c.skills[tab].forEach(function (s, i) { if (!s.pending) need(s, 'name', lang + '.skills.' + tab + '[' + i + ']'); });
      });
      (c.projects || []).forEach(function (p, i) {
        var w = lang + '.projects[' + i + ']';
        if (p.pending) return;
        need(p, 'id', w); need(p, 'title', w); need(p, 'summary', w);
        if (!isBlank(p.id) && !/^[A-Za-z0-9_-]+$/.test(p.id)) problems.push('Identificador só com letras, números, hífen e _ (sem espaços nem acentos): ' + w + '.id');
        if (seen[p.id]) problems.push('Projeto repetido (' + lang + '): ' + w + '.id');
        seen[p.id] = true;
        if (p.cover) { need(p.cover, 'src', w + '.cover'); need(p.cover, 'alt', w + '.cover'); }
        (p.decisions || []).forEach(function (d, j) { if (isBlank(d)) problems.push('Campo vazio: ' + w + '.decisions[' + j + ']'); });
        link(p.repoUrl, w + '.repoUrl', false);
        link(p.demoUrl, w + '.demoUrl', false);
      });
      (c.experience || []).forEach(function (e, i) {
        var w = lang + '.experience[' + i + ']';
        if (e.pending) return;
        need(e, 'org', w); need(e, 'role', w);
        (e.bullets || []).forEach(function (b, j) { if (!b.pending) need(b, 'text', w + '.bullets[' + j + ']'); });
      });
      (c.education || []).forEach(function (e, i) { need(e, 'title', lang + '.education[' + i + ']'); });
      (c.contact && c.contact.links || []).forEach(function (l, i) {
        if (l.pending) return;
        var w = lang + '.contact.links[' + i + ']';
        need(l, 'label', w);
        link(l.url, w + '.url', true);
      });
    });

    (function walk(node, where) {
      if (Array.isArray(node)) return node.forEach(function (c, i) { walk(c, where + '[' + i + ']'); });
      if (node && typeof node === 'object') {
        if (node.pending === true) return;
        return Object.keys(node).forEach(function (k) { walk(node[k], where ? where + '.' + k : k); });
      }
      if (typeof node === 'string' && PLACEHOLDER.test(node)) problems.push('Texto provisório em: ' + where);
    })({ pt: content.pt, en: content.en }, '');

    ['dark', 'light'].forEach(function (mode) {
      var t = content.theme && content.theme[mode];
      themeKeys().forEach(function (k) {
        if (!t || isBlank(t[k])) problems.push('Cor do tema faltando: theme.' + mode + '.' + k);
        else if (!/^[#a-zA-Z0-9(),.%\s-]+$/.test(t[k])) problems.push('Cor do tema inválida: theme.' + mode + '.' + k);
      });
    });
    return problems;
  }

  function coverPaths(content) {
    var out = [];
    function add(src) { if (src && out.indexOf(src) === -1) out.push(src); }
    ['pt', 'en'].forEach(function (lang) {
      var c = content[lang] || {};
      if (c.hero && c.hero.illustration) add(c.hero.illustration.src);
      (c.projects || []).forEach(function (p) { if (p.cover) add(p.cover.src); });
    });
    return out;
  }

  var api = { validateContent: validateContent, coverPaths: coverPaths };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
