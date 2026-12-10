// Rode antes de publicar: npm run check
// Falha (código 1) se o conteúdo quebrar alguma regra ou ainda houver item pendente.
const path = require('node:path');
const { findPending } = require('../js/content-helpers.js');
const { validateContent } = require('../js/content-rules.js');

function checkPublish(content) {
  const problems = validateContent(content).concat(findPending(content).map((where) => 'Pendente: ' + where));
  return { ok: problems.length === 0, problems };
}

if (require.main === module) {
  const content = require(path.join(__dirname, '..', 'js', 'content.js'));
  const result = checkPublish(content);
  if (result.ok) {
    console.log('Pronto para publicar: nenhum item pendente.');
  } else {
    console.log('Ainda não dá para publicar. Resolva estes itens no js/content.js:');
    result.problems.forEach((p) => console.log('  - ' + p));
    process.exitCode = 1;
  }
}

module.exports = { checkPublish };
