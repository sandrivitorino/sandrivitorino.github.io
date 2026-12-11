const test = require('node:test');
const assert = require('node:assert/strict');
const { visible, projectsForTab, findPending, sameShape } = require('../js/content-helpers.js');

const projects = [
  { id: 's1', kind: 'study', featured: false },
  { id: 'p1', kind: 'project', featured: true },
  { id: 'p2', kind: 'project', featured: false },
  { id: 'p3', kind: 'project', featured: true, pending: true },
];
const ids = (list) => list.map((p) => p.id);

test('visible remove itens pendentes', () => {
  assert.equal(visible([{ a: 1 }, { a: 2, pending: true }]).length, 1);
});

test('aba Destaques mostra só featured visíveis', () => {
  assert.deepEqual(ids(projectsForTab(projects, 'featured')), ['p1']);
});

test('aba Todos mostra só os projetos (estudos ficam na aba Estudos)', () => {
  assert.deepEqual(ids(projectsForTab(projects, 'all')), ['p1', 'p2']);
});

test('aba Estudos mostra só estudos', () => {
  assert.deepEqual(ids(projectsForTab(projects, 'studies')), ['s1']);
});

test('findPending encontra itens pendentes e ilustração provisória', () => {
  const content = {
    meta: {},
    pt: { hero: { illustration: { placeholder: true } }, skills: { languages: [{ name: 'Inglês', pending: true }] } },
    en: { hero: { illustration: { placeholder: false } }, skills: { languages: [{ name: 'English' }] } },
  };
  const found = findPending(content);
  assert.ok(found.includes('pt.skills.languages[0]'));
  assert.ok(found.includes('pt.hero.illustration'));
  assert.equal(found.length, 2);
});

test('findPending devolve vazio para conteúdo limpo', () => {
  assert.deepEqual(findPending({ pt: { hero: { illustration: { placeholder: false } }, list: [{ a: 1 }] } }), []);
});

test('sameShape aponta diferenças de tamanho e de chaves', () => {
  const diffs = sameShape({ a: [1, 2], b: { c: '' } }, { a: [1], b: { c: '', d: 1 } });
  assert.ok(diffs.includes('a'));
  assert.ok(diffs.includes('b.d'));
});

test('sameShape aponta diferença de tipo e aceita árvores iguais', () => {
  assert.ok(sameShape({ a: 'x' }, { a: 1 }).includes('a'));
  assert.deepEqual(sameShape({ a: [{ b: 'x' }], c: null }, { a: [{ b: 'y' }], c: null }), []);
});

test('campo opcional preenchido em um idioma e vazio (null) no outro não muda a estrutura', () => {
  assert.deepEqual(sameShape({ a: null, b: 'x' }, { a: 'texto', b: null }), []);
});
