(function (root) {
  // Chaves de cor de cada tema (claro e escuro). Placeholder da Task 1; a Task 2 completa este módulo.
  var THEME_KEYS = ['bg', 'text', 'strong', 'muted', 'glass', 'glassStrong', 'glassBorder', 'glassHighlight', 'shadow', 'blobA', 'blobB', 'blobC', 'btnBg', 'btnText', 'blur'];
  var api = { THEME_KEYS: THEME_KEYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
