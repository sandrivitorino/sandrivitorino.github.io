const test = require('node:test');
const assert = require('node:assert/strict');
const { escapeHtml, richText } = require('../js/text.js');

test('escapeHtml escapa tags, aspas e &', () => {
  assert.equal(escapeHtml('<a href="x">P&B</a>'), '&lt;a href=&quot;x&quot;&gt;P&amp;B&lt;/a&gt;');
});

test('escapeHtml escapa apóstrofo', () => {
  assert.equal(escapeHtml("it's"), 'it&#39;s');
});

test('escapeHtml de null vira string vazia', () => {
  assert.equal(escapeHtml(null), '');
});

test('richText converte **x** em <strong>', () => {
  assert.equal(richText('crio **sistemas** reais'), 'crio <strong>sistemas</strong> reais');
});

test('richText escapa HTML antes do negrito', () => {
  assert.equal(richText('**<b>x</b>**'), '<strong>&lt;b&gt;x&lt;/b&gt;</strong>');
});

test('richText deixa asterisco solto como texto', () => {
  assert.ok(!richText('a ** b').includes('<strong>'));
});
