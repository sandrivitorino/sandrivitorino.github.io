(function (root) {
  // Tema claro/escuro: escolha inicial, memória da escolha e as cores do content.js virando CSS.
  var STORAGE_KEY = 'portfolio-theme';
  var THEMES = ['dark', 'light'];
  // Chaves de cor de cada tema. "blur" é a força do desfoque do vidro.
  var THEME_KEYS = ['bg', 'text', 'strong', 'muted', 'glass', 'glassStrong', 'glassBorder', 'glassHighlight', 'shadow', 'blobA', 'blobB', 'blobC', 'btnBg', 'btnText', 'blur'];

  function isTheme(value) { return THEMES.indexOf(value) !== -1; }

  function initialTheme(saved, prefersLight) {
    if (isTheme(saved)) return saved;
    return prefersLight ? 'light' : 'dark';
  }

  function readSavedTheme(storage) {
    try {
      var value = storage && storage.getItem(STORAGE_KEY);
      return isTheme(value) ? value : null;
    } catch (e) { return null; }
  }

  function saveTheme(storage, theme) {
    try { if (storage) storage.setItem(STORAGE_KEY, theme); } catch (e) { /* segue sem salvar */ }
  }

  function cssName(key) { return '--' + key.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); }); }

  // Só aceita valores de cor/medida simples: nada que feche a regra ou abra outra.
  var SAFE = /^[#a-zA-Z0-9(),.%\s-]+$/;

  function themeToCss(theme) {
    return THEMES.map(function (mode) {
      var t = (theme && theme[mode]) || {};
      var decls = THEME_KEYS.map(function (key) {
        var value = String(t[key] == null ? '' : t[key]).trim();
        if (!value || !SAFE.test(value)) throw new Error('Valor inválido em theme.' + mode + '.' + key + ': ' + value);
        return cssName(key) + ':' + value;
      });
      return '[data-theme="' + mode + '"]{' + decls.join(';') + '}';
    }).join('');
  }

  var api = { THEME_KEYS: THEME_KEYS, initialTheme: initialTheme, readSavedTheme: readSavedTheme, saveTheme: saveTheme, themeToCss: themeToCss };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
