const test = require('node:test');
const assert = require('node:assert/strict');
const CONTENT = require('./fixtures/content-sample.js');
const { segments } = require('../js/hero-typing.js');

test('divide o texto em trechos normais e em negrito', () => {
  assert.deepEqual(segments('a **b** c'), [{ text: 'a ', bold: false }, { text: 'b', bold: true }, { text: ' c', bold: false }]);
  assert.deepEqual(segments('**x**'), [{ text: 'x', bold: true }]);
});

test('** sem par fica como texto normal', () => {
  assert.deepEqual(segments('a ** b'), [{ text: 'a ** b', bold: false }]);
});

test('texto vazio não gera trechos', () => {
  assert.deepEqual(segments(''), []);
  assert.deepEqual(segments(null), []);
});

test('juntando os trechos sai o texto sem os ** dos parágrafos reais', () => {
  for (const lang of ['pt', 'en']) {
    for (const p of CONTENT[lang].hero.paragraphs) {
      assert.equal(segments(p).map((s) => s.text).join(''), p.replace(/\*\*(\S(?:[^*]*?\S)?)\*\*/g, '$1'));
    }
  }
});

const { typedHtml } = require('../js/hero-typing.js');

test('os primeiros N caracteres viram HTML com o negrito no lugar certo', () => {
  const segs = segments('Meu o **Caderninho**, <ok>');
  assert.equal(typedHtml(segs, 1), 'M');
  assert.equal(typedHtml(segs, 8), 'Meu o <strong>Ca</strong>');
  assert.equal(typedHtml(segs, 100), 'Meu o <strong>Caderninho</strong>, &lt;ok&gt;');
  assert.equal(typedHtml(segs, 0), '');
});
