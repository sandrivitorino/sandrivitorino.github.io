(function (root) {
  // Qual seção está sendo lida: a última cujo topo já passou da "linha de leitura".
  // No começo da página devolve null (aí quem fica destacado é o nome).
  // No fim da página devolve a última seção, mesmo que ela seja curta e nunca chegue na linha.
  function pickSection(sections, line, atBottom) {
    if (!sections.length) return null;
    if (atBottom) return sections[sections.length - 1].id;
    var current = null;
    sections.forEach(function (s) { if (s.top <= line) current = s.id; });
    return current;
  }

  var api = { pickSection: pickSection };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
