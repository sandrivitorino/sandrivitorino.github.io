const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const CONTENT = require('../js/content.js');
const { sameShape, findPending } = require('../js/content-helpers.js');
const { validateContent, coverPaths } = require('../js/content-rules.js');

const root = path.join(__dirname, '..');
const LANGS = ['pt', 'en'];

test('PT e EN têm a mesma estrutura', () => {
  assert.deepEqual(sameShape(CONTENT.pt, CONTENT.en), []);
});

test('o conteúdo cumpre as regras permanentes', () => {
  assert.deepEqual(validateContent(CONTENT), []);
});

test('toda capa e a ilustração existem e têm texto alternativo', () => {
  for (const src of coverPaths(CONTENT)) assert.ok(fs.existsSync(path.join(root, src)), src);
  for (const lang of LANGS) {
    for (const p of CONTENT[lang].projects) if (p.cover) assert.ok(p.cover.alt.trim().length > 0, p.id);
    assert.ok(CONTENT[lang].hero.illustration.alt.trim().length > 0);
  }
});

test('itens pendentes são encontrados para o npm run check', () => {
  const pending = findPending(CONTENT);
  assert.ok(pending.includes('pt.skills.tools[8]'));
  assert.ok(!pending.some((p) => p.includes('illustration')));
});
