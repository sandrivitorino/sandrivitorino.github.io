const test = require('node:test');
const assert = require('node:assert/strict');
const R = require('../js/render.js');
const { icon } = require('../js/icons.js');
const CONTENT = require('../js/content.js');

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

test('apresentação converte negrito', () => {
  const L = { ...CONTENT.pt, hero: { ...CONTENT.pt.hero, paragraphs: ['crio **x**'] } };
  assert.ok(R.renderHero(L).includes('<strong>x</strong>'));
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
