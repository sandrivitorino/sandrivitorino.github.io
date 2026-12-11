const test = require('node:test');
const assert = require('node:assert/strict');
const R = require('../js/render.js');
const { icon } = require('../js/icons.js');
const CONTENT = require('./fixtures/content-sample.js');

const ui = CONTENT.pt.ui;
const base = {
  id: 'x', kind: 'project', featured: true, status: null, title: 'Projeto', summary: 'Resumo',
  result: null, tags: ['Java'], icon: 'folder', cover: null, problem: 'P', solution: 'S',
  decisions: ['D1'], stack: ['Java'], repoUrl: null, demoUrl: null,
};

test('painel de skills esconde itens pendentes', () => {
  const html = R.renderSkillPanel([{ name: 'Java', icon: 'java' }, { name: 'Figma', icon: 'palette', pending: true }]);
  assert.ok(html.includes('Java'));
  assert.ok(!html.includes('Figma'));
});

test('card de projeto escapa o título', () => {
  assert.ok(R.renderProjectCards([{ ...base, title: 'A & B' }], ui).includes('A &amp; B'));
});

test('card em construção mostra a etiqueta', () => {
  assert.ok(R.renderProjectCards([{ ...base, status: 'in-progress' }], ui).includes(ui.inProgress));
});

test('card leva o id do projeto', () => {
  assert.ok(R.renderProjectCards([base], ui).includes('data-project-id="x"'));
});

test('detalhe sem repositório público não tem link de código', () => {
  const html = R.renderProjectDetail({ ...base, repoUrl: null }, ui);
  assert.ok(!html.includes('href="https://github.com'));
  assert.ok(html.includes(ui.noPublicCode));
});

test('detalhe com repositório abre o GitHub em nova aba', () => {
  const html = R.renderProjectDetail({ ...base, repoUrl: 'https://github.com/sandrivitorino/x' }, ui);
  assert.ok(html.includes('href="https://github.com/sandrivitorino/x"'));
  assert.ok(html.includes('target="_blank"'));
  assert.ok(html.includes('rel="noopener"'));
});

test('detalhe sem decisões não mostra o título da seção', () => {
  assert.ok(!R.renderProjectDetail({ ...base, decisions: [] }, ui).includes(ui.decisions));
});

test('formação não imprime null', () => {
  assert.ok(!R.renderEducation([{ title: 'X', provider: null, period: '2026', status: 'Em curso' }]).includes('null'));
});

test('contato sem links visíveis não tem âncoras', () => {
  assert.ok(!R.renderContact({ intro: 'Oi', links: [{ label: 'E-mail', url: '', icon: 'mail', pending: true }] }).includes('<a'));
});

test('experiência esconde tópicos pendentes', () => {
  const html = R.renderExperience(CONTENT.pt.experience);
  assert.ok(!html.includes('[N]'));
  assert.ok(html.includes('Câmara Municipal'));
});

test('ícone desconhecido cai no genérico', () => {
  assert.ok(icon('nao-existe').startsWith('<svg'));
});

const many = (n) => Array.from({ length: n }, (_, i) => ({ ...base, id: 'p' + (i + 1) }));
const bannerIds = (n) => [...R.renderProjectCards(many(n), ui).matchAll(/class="project-card project-card--banner" data-project-id="([^"]+)"/g)].map((m) => m[1]);

test('o primeiro projeto vira banner; com 3, só ele', () => {
  assert.deepEqual(bannerIds(1), ['p1']);
  assert.deepEqual(bannerIds(3), ['p1']);
});

test('com 2 projetos, o segundo sobraria sozinho: os dois viram banner', () => {
  assert.deepEqual(bannerIds(2), ['p1', 'p2']);
});

test('se sobra um sozinho no fim, ele também vira banner', () => {
  assert.deepEqual(bannerIds(4), ['p1', 'p4']);
  assert.deepEqual(bannerIds(16), ['p1', 'p16']);
});

test('item pendente não conta para decidir o banner', () => {
  const list = many(4); list[3].pending = true;
  assert.deepEqual([...R.renderProjectCards(list, ui).matchAll(/project-card--banner" data-project-id="([^"]+)"/g)].map((m) => m[1]), ['p1']);
});

test('sem projetos não quebra', () => {
  assert.ok(!R.renderProjectCards([], ui).includes('project-card'));
});

test('ICON_NAMES lista os ícones para a galeria do editor', () => {
  const { ICON_NAMES } = require('../js/icons.js');
  assert.ok(ICON_NAMES.includes('java'));
  assert.ok(ICON_NAMES.includes('folder'));
  assert.ok(!ICON_NAMES.includes('generic'));
});

test('link que não é https:// nem mailto: nunca vira href', () => {
  const contact = R.renderContact({ intro: 'oi', links: [{ label: 'X', url: 'javascript:alert(1)', icon: 'globe' }] });
  assert.ok(!contact.includes('javascript:'));
  const detail = R.renderProjectDetail({ ...base, repoUrl: 'javascript:alert(1)', demoUrl: 'data:text/html,x' }, ui);
  assert.ok(!detail.includes('javascript:') && !detail.includes('data:text'));
  assert.ok(R.renderContact({ intro: 'oi', links: [{ label: 'E-mail', url: 'mailto:a@b.c', icon: 'mail' }] }).includes('href="mailto:a@b.c"'));
});

test('contato vira cartão com nome e frase', () => {
  const html = R.renderContact({ intro: 'oi', links: [{ label: 'LinkedIn', hint: 'Me mande <sua> ideia', url: 'https://linkedin.com/in/x', icon: 'linkedin' }] });
  assert.ok(html.includes('class="contact-card"'));
  assert.ok(html.includes('<span class="cc-label">LinkedIn</span>'));
  assert.ok(html.includes('<span class="cc-hint">Me mande &lt;sua&gt; ideia</span>'));
});

test('cartão de e-mail abre ao tocar: mostra o endereço, Copiar e Abrir e-mail', () => {
  const ui = { copy: 'Copiar', openEmail: 'Abrir e-mail' };
  const html = R.renderContact({ intro: 'oi', links: [{ label: 'E-mail', hint: 'frase', url: 'mailto:a@b.c', icon: 'mail' }, { label: 'GitHub', url: 'https://github.com/x', icon: 'github' }] }, ui);
  const [mail, rest] = html.split('class="contact-card" href="https://github.com/x"');
  assert.ok(mail.includes('<button type="button" class="contact-card cx-toggle" aria-expanded="false"'));
  assert.ok(mail.includes('class="cx-panel"') && mail.includes('data-open="false"'));
  assert.ok(mail.includes('<span class="cx-addr">a@b.c</span>'));
  assert.ok(mail.includes('data-copy="a@b.c"') && mail.includes('>Copiar<'));
  assert.ok(mail.includes('href="mailto:a@b.c"') && mail.includes('>Abrir e-mail<'));
  assert.ok(!mail.includes('target="_blank"'));
  assert.ok(rest.includes('target="_blank"'));
});

test('cartões de contato têm a mesma largura (grade com colunas iguais)', () => {
  const css = require('fs').readFileSync(require('path').join(__dirname, '..', 'css', 'styles.css'), 'utf8');
  assert.ok(/\.contact-links \{[^}]*grid-template-columns: repeat\(3, 1fr\)/.test(css));
});

test('na formação, o status fica à direita também no celular', () => {
  const css = require('fs').readFileSync(require('path').join(__dirname, '..', 'css', 'styles.css'), 'utf8');
  assert.ok(!/\.edu-item\s*\{\s*flex-direction:\s*column/.test(css));
});
