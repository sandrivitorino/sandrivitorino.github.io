const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const CONTENT = require('./fixtures/content-sample.js');
const R = require('../js/render.js');

const root = path.join(__dirname, '..');

test('janela de detalhe tem seu próprio seletor PT | EN', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const dialog = html.slice(html.indexOf('<dialog'), html.indexOf('</dialog>'));
  assert.ok(dialog.includes('data-lang="pt"'));
  assert.ok(dialog.includes('data-lang="en"'));
});

test('nome da skill não é cortado com reticências', () => {
  const css = fs.readFileSync(path.join(root, 'css', 'styles.css'), 'utf8');
  const rule = css.slice(css.indexOf('.skill-card span'), css.indexOf('}', css.indexOf('.skill-card span')));
  assert.ok(!rule.includes('ellipsis'));
});

test('card de projeto não esconde o resumo do leitor de tela', () => {
  const base = CONTENT.pt.projects[0];
  assert.ok(!R.renderProjectCards([base], CONTENT.pt.ui).includes('aria-label'));
});

test('saudação também tem o espaço reservado (nada pula se ela quebrar a linha)', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes('data-hero="greet-ghost"'));
});

test('prévia do editor só aceita conteúdo do próprio endereço ou de arquivo local', () => {
  const main = fs.readFileSync(path.join(root, 'js', 'main.js'), 'utf8');
  assert.ok(main.includes("event.origin !== window.location.origin"));
});

test('apresentação com ou sem vidro segue a opção meta.heroGlass', () => {
  const main = fs.readFileSync(path.join(root, 'js', 'main.js'), 'utf8');
  assert.ok(main.includes("classList.toggle('glass', C.meta.heroGlass === true)"));
  const editor = fs.readFileSync(path.join(root, 'editor', 'editor.js'), 'utf8');
  assert.ok(editor.includes("['meta', 'heroGlass']"));
  assert.equal(typeof require('../js/content.js').meta.heroGlass, 'boolean');
});
