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

test('CSS e JS carregam com versão, para o navegador não mostrar o site antigo depois de publicar', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const refs = [...html.matchAll(/(?:href|src)="((?:css|js)\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(refs.length >= 10);
  for (const r of refs) assert.match(r, /\?v=dev$/, r);
  const deploy = fs.readFileSync(path.join(root, '.github', 'workflows', 'deploy.yml'), 'utf8');
  assert.ok(deploy.includes('?v=dev'), 'o deploy troca ?v=dev pela versão publicada');
});

test('botões da apresentação ficam fora do bloco de texto (a bonequinha centraliza no texto)', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const copy = html.slice(html.indexOf('class="hero-copy"'), html.indexOf('class="hero-figure"'));
  const copyEnd = copy.indexOf('data-mount="hero-actions"');
  assert.ok(copyEnd > 0);
  assert.ok(html.includes('data-hero="tagline"'));
});

test('contato: e-mail, LinkedIn e GitHub, cada um com uma frase', () => {
  const c = require('../js/content.js');
  assert.deepEqual(c.pt.contact.links.map((l) => l.label), ['E-mail', 'LinkedIn', 'GitHub']);
  assert.deepEqual(c.en.contact.links.map((l) => l.label), ['Email', 'LinkedIn', 'GitHub']);
  for (const lang of ['pt', 'en']) for (const l of c[lang].contact.links) assert.ok(l.hint, 'frase do contato: ' + l.label);
  assert.ok(c.pt.hero.tagline && c.en.hero.tagline);
});

test('barra de cima: menu das seções, sol no escuro e lua no claro, opção sem comentários', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes('data-mount="nav"'));
  assert.ok(html.includes('class="theme-sun"') && html.includes('class="theme-moon"'));
  assert.ok(html.includes('data-menu-toggle'));
  const c = require('../js/content.js');
  for (const lang of ['pt', 'en']) {
    assert.deepEqual(Object.keys(c[lang].ui.nav), ['skills', 'projects', 'experience', 'education', 'contact']);
  }
  assert.equal(typeof c.meta.codeComments, 'boolean');
  const main = fs.readFileSync(path.join(root, 'js', 'main.js'), 'utf8');
  assert.ok(main.includes("classList.toggle('no-comments', C.meta.codeComments === false)"));
  const editor = fs.readFileSync(path.join(root, 'editor', 'editor.js'), 'utf8');
  assert.ok(editor.includes("['meta', 'codeComments']"));
});

test('abas que não cabem deslizam com o dedo, mostram que tem mais e centralizam a escolhida', () => {
  const css = fs.readFileSync(path.join(root, 'css', 'styles.css'), 'utf8');
  assert.ok(css.includes('.tabs-wrap.more-right') && css.includes('.tabs-wrap.more-left'));
  assert.ok(css.includes('scroll-snap-type: x'));
  const main = fs.readFileSync(path.join(root, 'js', 'main.js'), 'utf8');
  assert.ok(main.includes('function updateFades(') && main.includes('function centerActive('));
});

test('Claude Code e ChatGPT têm ícones diferentes (estrela e símbolo da OpenAI)', () => {
  const c = require('../js/content.js');
  for (const lang of ['pt', 'en']) {
    const tools = c[lang].skills.tools;
    assert.equal(tools.find((t) => t.name === 'Claude Code').icon, 'sparkle');
    assert.equal(tools.find((t) => t.name === 'ChatGPT').icon, 'openai');
  }
  const { ICON_NAMES } = require('../js/icons.js');
  assert.ok(ICON_NAMES.includes('sparkle') && ICON_NAMES.includes('openai'));
});

test('Worklog mostra o código e o site no ar', () => {
  const c = require('../js/content.js');
  for (const lang of ['pt', 'en']) {
    const w = c[lang].projects.find((p) => p.id === 'worklog');
    assert.equal(w.repoUrl, 'https://github.com/sandrivitorino/worklog-web');
    assert.equal(w.demoUrl, 'https://worklog-sv13.onrender.com/');
  }
});

test('Worklog tem capa com a tela inicial, e a imagem existe', () => {
  const c = require('../js/content.js');
  for (const lang of ['pt', 'en']) {
    const w = c[lang].projects.find((p) => p.id === 'worklog');
    assert.equal(w.cover.src, 'assets/img/worklog/inicio.png');
    assert.ok(w.cover.alt);
  }
  assert.ok(fs.existsSync(path.join(root, 'assets', 'img', 'worklog', 'inicio.png')));
});

test('apresentação sem "estudante": formada em Engenharia de Software', () => {
  const c = require('../js/content.js');
  const pt = c.pt.hero.paragraphs.join(' '), en = c.en.hero.paragraphs.join(' ');
  assert.ok(!/estudante|formatura/i.test(pt) && /formada/.test(pt));
  assert.ok(!/student|graduating/i.test(en) && /graduate/i.test(en));
});

test('o cartão de e-mail mantém a frase e há aviso de "copiado"', () => {
  const c = require('../js/content.js');
  assert.equal(c.pt.contact.links[0].hint, 'Me conte sua ideia ou proposta');
  for (const lang of ['pt', 'en']) for (const k of ['copy', 'copied', 'openEmail']) assert.ok(c[lang].ui[k], lang + '.ui.' + k);
});
