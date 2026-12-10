(function (root) {
  var STORAGE_KEY = 'portfolio-lang';
  var LANGS = ['pt', 'en'];

  function isLang(value) { return LANGS.indexOf(value) !== -1; }

  // Português é o padrão. Inglês só se a pessoa escolheu ou se o navegador está em inglês.
  function detectLanguage(saved, languages) {
    if (isLang(saved)) return saved;
    var first = languages && languages[0];
    if (typeof first === 'string' && first.toLowerCase().indexOf('en') === 0) return 'en';
    return 'pt';
  }

  // O navegador pode bloquear o localStorage (modo privado, file://): nunca deixamos isso quebrar a página.
  function readSavedLanguage(storage) {
    try {
      var value = storage && storage.getItem(STORAGE_KEY);
      return isLang(value) ? value : null;
    } catch (e) {
      return null;
    }
  }

  function saveLanguage(storage, lang) {
    try { if (storage) storage.setItem(STORAGE_KEY, lang); } catch (e) { /* sem armazenamento, segue sem salvar */ }
  }

  function htmlLang(lang) { return lang === 'en' ? 'en' : 'pt-BR'; }

  var api = { detectLanguage: detectLanguage, readSavedLanguage: readSavedLanguage, saveLanguage: saveLanguage, htmlLang: htmlLang };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
