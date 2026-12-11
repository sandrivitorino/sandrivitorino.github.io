const test = require('node:test');
const assert = require('node:assert');
const { pickSection } = require('../js/scrollspy.js');

const secs = [{ id: 'skills', top: 800 }, { id: 'projects', top: 1500 }, { id: 'contact', top: 3000 }];

test('no começo da página nenhuma seção fica marcada (vale o nome)', () => {
  assert.equal(pickSection(secs, 300, false), null);
});

test('marca a última seção cujo topo já passou da linha de leitura', () => {
  assert.equal(pickSection(secs, 900, false), 'skills');
  assert.equal(pickSection(secs, 1500, false), 'projects');
  assert.equal(pickSection(secs, 2999, false), 'projects');
});

test('no fim da página marca a última seção, mesmo curta', () => {
  assert.equal(pickSection(secs, 2500, true), 'contact');
});

test('lista vazia não quebra', () => {
  assert.equal(pickSection([], 500, true), null);
});
