const test = require('node:test');
const assert = require('node:assert/strict');
const CONTENT = require('./fixtures/content-sample.js');
const { initialTheme, readSavedTheme, saveTheme, themeToCss, THEME_KEYS } = require('../js/theme.js');

test('sem escolha salva, segue o sistema', () => {
  assert.equal(initialTheme(null, true), 'light');
  assert.equal(initialTheme(null, false), 'dark');
});

test('escolha salva vence o sistema; escolha inválida é ignorada', () => {
  assert.equal(initialTheme('dark', true), 'dark');
  assert.equal(initialTheme('xx', true), 'light');
});

test('armazenamento bloqueado não quebra', () => {
  const blocked = { getItem() { throw new Error('x'); }, setItem() { throw new Error('x'); } };
  assert.equal(readSavedTheme(blocked), null);
  assert.doesNotThrow(() => saveTheme(blocked, 'light'));
});

test('tema salvo é lido de volta', () => {
  const store = {}; const s = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
  saveTheme(s, 'light');
  assert.equal(store['portfolio-theme'], 'light');
  assert.equal(readSavedTheme(s), 'light');
});

test('themeToCss gera as variáveis dos dois temas', () => {
  const css = themeToCss(CONTENT.theme);
  assert.ok(css.includes('[data-theme="dark"]{'));
  assert.ok(css.includes('--glass-strong:rgba(255,255,255,.07)'));
  assert.ok(css.includes('--bg:#eceef2'));
  assert.ok(css.includes('--blob-a:') && css.includes('--btn-bg:') && css.includes('--blur:22px'));
  assert.equal(THEME_KEYS.length, 15);
});

test('valor que quebraria o CSS é recusado', () => {
  for (const bad of ['red;}body{display:none', 'red}', '<b>']) {
    const t = JSON.parse(JSON.stringify(CONTENT.theme));
    t.dark.bg = bad;
    assert.throws(() => themeToCss(t), Error);
  }
});
