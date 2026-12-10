(function (root) {
  var ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  // Transforma qualquer valor em texto seguro para colocar dentro do HTML.
  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    return String(value).replace(/[&<>"']/g, function (ch) { return ENTITIES[ch]; });
  }

  // Escapa o texto e depois converte **trecho** em <strong>trecho</strong>.
  function richText(str) {
    return escapeHtml(str).replace(/\*\*(\S(?:[^*]*?\S)?)\*\*/g, '<strong>$1</strong>');
  }

  var api = { escapeHtml: escapeHtml, richText: richText };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
