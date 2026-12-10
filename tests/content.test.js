const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const CONTENT = require('../js/content.js');
const { sameShape } = require('../js/content-helpers.js');
const { validateContent, coverPaths } = require('../js/content-rules.js');

const root = path.join(__dirname, '..');

test('PT e EN têm a mesma estrutura', () => {
  assert.deepEqual(sameShape(CONTENT.pt, CONTENT.en), []);
});

test('o conteúdo cumpre as regras permanentes', () => {
  assert.deepEqual(validateContent(CONTENT), []);
});

test('toda capa e a ilustração existem na pasta', () => {
  for (const src of coverPaths(CONTENT)) assert.ok(fs.existsSync(path.join(root, src)), 'Arquivo não encontrado: ' + src);
});
