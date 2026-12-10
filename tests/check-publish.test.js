const test = require('node:test');
const assert = require('node:assert/strict');
const { checkPublish } = require('../tools/check-publish.js');
const CONTENT = require('../js/content.js');

test('conteúdo com item pendente não pode ser publicado', () => {
  const result = checkPublish({ pt: { skills: { tools: [{ name: 'Figma', pending: true }] } } });
  assert.equal(result.ok, false);
  assert.ok(result.problems.some((p) => p.includes('pt.skills.tools[0]')));
});

test('conteúdo sem pendências e dentro das regras pode ser publicado', () => {
  const clean = JSON.parse(JSON.stringify(CONTENT), (key, value) =>
    Array.isArray(value) ? value.filter((item) => !(item && item.pending === true)) : value);
  assert.deepEqual(checkPublish(clean), { ok: true, problems: [] });
});

test('conteúdo que quebra uma regra não pode ser publicado', () => {
  const broken = JSON.parse(JSON.stringify(CONTENT));
  broken.pt.projects[0].title = '';
  assert.equal(checkPublish(broken).ok, false);
});
