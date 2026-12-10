const test = require('node:test');
const assert = require('node:assert/strict');
const { detectLanguage, readSavedLanguage, saveLanguage, htmlLang } = require('../js/i18n.js');

test('escolha salva vence o navegador', () => {
  assert.equal(detectLanguage('en', ['pt-BR']), 'en');
  assert.equal(detectLanguage('pt', ['en-US']), 'pt');
});

test('sem escolha salva, inglês só para navegador em inglês', () => {
  assert.equal(detectLanguage(null, ['en-GB']), 'en');
  assert.equal(detectLanguage(null, ['pt-PT']), 'pt');
  assert.equal(detectLanguage(null, ['es-ES']), 'pt');
  assert.equal(detectLanguage(null, undefined), 'pt');
  assert.equal(detectLanguage(null, []), 'pt');
});

test('escolha salva inválida é ignorada', () => {
  assert.equal(detectLanguage('fr', ['en-US']), 'en');
});

test('readSavedLanguage não quebra quando o armazenamento está bloqueado', () => {
  assert.equal(readSavedLanguage({ getItem() { throw new Error('blocked'); } }), null);
});

test('readSavedLanguage ignora valor inválido', () => {
  assert.equal(readSavedLanguage({ getItem: () => 'xx' }), null);
});

test('readSavedLanguage lê a chave portfolio-lang', () => {
  assert.equal(readSavedLanguage({ getItem: (k) => (k === 'portfolio-lang' ? 'en' : null) }), 'en');
});

test('saveLanguage não lança com armazenamento bloqueado', () => {
  assert.doesNotThrow(() => saveLanguage({ setItem() { throw new Error('blocked'); } }, 'en'));
});

test('htmlLang devolve o código do documento', () => {
  assert.equal(htmlLang('pt'), 'pt-BR');
  assert.equal(htmlLang('en'), 'en');
});
