(function (root) {
  // Transforma o conteúdo editado no texto completo do arquivo js/content.js.
  // Gera por serialização (JSON), nunca juntando texto do usuário, então aspas e quebras de linha não quebram o arquivo.
  var HEADER = [
    '// Todo o texto do portfólio mora aqui, em português (pt) e inglês (en).',
    '// Este arquivo foi gerado pelo editar.html. Dá para editar à mão também, com cuidado:',
    '//   - As duas árvores têm exatamente a mesma estrutura (PT e EN).',
    '//   - Qualquer item com "pending": true NÃO aparece na página.',
    '//   - "repoUrl": null esconde o botão de código.',
    '//   - O bloco "theme" guarda as cores dos modos escuro e claro.',
  ].join('\n');

  function serializeContent(content) {
    var json = JSON.stringify(content, null, 2)
      .replace(/</g, '\\u003c')        // impede "</script>" dentro do arquivo
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
    return HEADER + '\n(function (root) {\n  var CONTENT = ' + json.replace(/\n/g, '\n  ') + ';\n\n' +
      "  if (typeof module !== 'undefined' && module.exports) module.exports = CONTENT;\n" +
      '  else root.PORTFOLIO_CONTENT = CONTENT;\n' +
      '})(this);\n';
  }

  var api = { serializeContent: serializeContent };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Portfolio = Object.assign(root.Portfolio || {}, api);
})(this);
