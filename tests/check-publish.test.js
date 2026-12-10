const test = require('node:test');
const assert = require('node:assert/strict');
const { checkPublish } = require('../tools/check-publish.js');

test('conteúdo com item pendente não pode ser publicado', () => {
  const result = checkPublish({ pt: { skills: { tools: [{ name: 'Figma', pending: true }] } } });
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes('pt.skills.tools[0]')));
});

test('conteúdo limpo pode ser publicado', () => {
  assert.deepEqual(checkPublish({ pt: { hero: { illustration: { placeholder: false } } } }), { ok: true, problems: [] });
});
