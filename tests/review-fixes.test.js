const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const CONTENT = require('../js/content.js');
const R = require('../js/render.js');

const root = path.join(__dirname, '..');
const project = (lang, id) => CONTENT[lang].projects.find((p) => p.id === id);

test('janela de detalhe tem seu próprio seletor PT | EN', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const dialog = html.slice(html.indexOf('<dialog'), html.indexOf('</dialog>'));
  assert.ok(dialog.includes('data-lang="pt"'));
  assert.ok(dialog.includes('data-lang="en"'));
});

test('Worklog descreve os dois gatilhos de envio, como no README', () => {
  for (const lang of ['pt', 'en']) {
    const text = project(lang, 'worklog').decisions.join(' ');
    assert.ok(/5 min/.test(text), lang);
    assert.ok(/15 min/.test(text), lang);
  }
});

test('Quem Saiu? só promete o que o README garante (os seguidores)', () => {
  assert.ok(project('pt', 'quem-saiu').result.includes('seguidores'));
  assert.ok(project('en', 'quem-saiu').result.includes('followers'));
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
