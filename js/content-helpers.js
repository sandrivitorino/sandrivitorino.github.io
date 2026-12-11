(function (root) {
  // Esconde tudo que ainda não foi confirmado (pending: true).
  function visible(items) {
    return (items || []).filter(function (item) { return !(item && item.pending === true); });
  }

  // Decide quais projetos aparecem em cada aba de Projetos.
  function projectsForTab(projects, tab) {
    var list = visible(projects);
    if (tab === 'featured') return list.filter(function (p) { return p.featured === true; });
    if (tab === 'studies') return list.filter(function (p) { return p.kind === 'study'; });
    var main = list.filter(function (p) { return p.kind !== 'study'; });
    var studies = list.filter(function (p) { return p.kind === 'study'; });
    return main.concat(studies);
  }

  function isObject(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }

  // Lista os caminhos de tudo que ainda impede a publicação.
  function findPending(content) {
    var found = [];
    function walk(node, path) {
      if (Array.isArray(node)) {
        node.forEach(function (child, i) { walk(child, path + '[' + i + ']'); });
        return;
      }
      if (!isObject(node)) return;
      if (node.pending === true || node.placeholder === true) found.push(path);
      Object.keys(node).forEach(function (key) { walk(node[key], path ? path + '.' + key : key); });
    }
    walk(content, '');
    return found;
  }

  function kind(value) {
    if (Array.isArray(value)) return 'array';
    if (value === null) return 'null';
    return typeof value;
  }

  // Compara a estrutura das árvores PT e EN; devolve onde elas diferem.
  function sameShape(a, b) {
    var diffs = [];
    function walk(x, y, path) {
      // Campo opcional: texto num idioma e vazio (null) no outro é aceito; a página só mostra o que tem texto.
      if ((x === null && typeof y === 'string') || (y === null && typeof x === 'string')) return;
      if (kind(x) !== kind(y)) { diffs.push(path); return; }
      if (Array.isArray(x)) {
        if (x.length !== y.length) { diffs.push(path); return; }
        x.forEach(function (child, i) { walk(child, y[i], path + '[' + i + ']'); });
        return;
      }
      if (isObject(x)) {
        var keys = Object.keys(x).concat(Object.keys(y).filter(function (k) { return !(k in x); }));
        keys.forEach(function (key) {
          var next = path ? path + '.' + key : key;
          if (!(key in x) || !(key in y)) diffs.push(next);
          else walk(x[key], y[key], next);
        });
      }
    }
    walk(a, b, '');
    return diffs;
  }

  var api = { visible: visible, projectsForTab: projectsForTab, findPending: findPending, sameShape: sameShape };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
