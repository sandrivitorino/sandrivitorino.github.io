const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const CONTENT = require('./fixtures/content-sample.js');
const { serializeContent } = require('../js/content-serialize.js');
const { validateContent } = require('../js/content-rules.js');

function loadBack(source) {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-')), 'content.js');
  fs.writeFileSync(file, source, 'utf8');
  return require(file);
}

test('o arquivo gerado carrega igual ao conteúdo', () => {
  const back = loadBack(serializeContent(CONTENT));
  assert.deepStrictEqual(back, JSON.parse(JSON.stringify(CONTENT)));
  assert.deepEqual(validateContent(back), []);
});

test('texto com aspas, barra, quebra de linha, </script>, emoji e acentos sobrevive', () => {
  const tricky = 'Aspas " \' barra \\ quebra\nlinha </script> 🚀 ação';
  const c = JSON.parse(JSON.stringify(CONTENT));
  c.pt.projects[0].title = tricky;
  const source = serializeContent(c);
  assert.ok(!source.includes('</script'));
  assert.equal(loadBack(source).pt.projects[0].title, tricky);
});

test('o arquivo gerado funciona no navegador (define PORTFOLIO_CONTENT)', () => {
  const root = {};
  new Function(serializeContent(CONTENT)).call(root);
  assert.deepStrictEqual(root.PORTFOLIO_CONTENT, JSON.parse(JSON.stringify(CONTENT)));
});
