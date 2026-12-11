(function (root) {
  // Divide um parágrafo em trechos normais e em negrito, para a digitação já escrever
  // os destaques em Hermit. Mesma regra do richText: **texto** vira negrito; ** solto fica como texto.
  var BOLD = /\*\*(\S(?:[^*]*?\S)?)\*\*/g;

  function segments(str) {
    var out = [], last = 0, m;
    str = str == null ? '' : String(str);
    BOLD.lastIndex = 0;
    while ((m = BOLD.exec(str)) !== null) {
      if (m.index > last) out.push({ text: str.slice(last, m.index), bold: false });
      out.push({ text: m[1], bold: true });
      last = m.index + m[0].length;
    }
    if (last < str.length) out.push({ text: str.slice(last), bold: false });
    return out;
  }

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // HTML dos primeiros n caracteres. A digitação redesenha o trecho inteiro a cada letra,
  // em vez de ir somando letras num mesmo nó: assim nada se perde se o navegador
  // (por exemplo, o tradutor automático) trocar os textos da página no meio do caminho.
  function typedHtml(segs, n) {
    var out = '';
    for (var i = 0; i < segs.length && n > 0; i++) {
      var part = esc(segs[i].text.slice(0, n));
      n -= segs[i].text.length;
      out += segs[i].bold ? '<strong>' + part + '</strong>' : part;
    }
    return out;
  }

  var api = { segments: segments, typedHtml: typedHtml };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
