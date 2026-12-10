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

  var api = { segments: segments };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
