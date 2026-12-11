const test = require('node:test');
const assert = require('node:assert/strict');
const CONTENT = require('./fixtures/content-sample.js');
const { validateContent, coverPaths } = require('../js/content-rules.js');

const copy = () => JSON.parse(JSON.stringify(CONTENT));
const has = (problems, text) => problems.some((p) => p.includes(text));

test('o conteúdo atual não tem problemas', () => {
  assert.deepEqual(validateContent(CONTENT), []);
});

test('PT e EN com estruturas diferentes é problema, com o caminho', () => {
  const c = copy();
  c.en.skills.backend.pop();
  assert.ok(has(validateContent(c), 'skills.backend'));
});

test('projeto sem título é problema', () => {
  const c = copy();
  c.pt.projects[0].title = '  ';
  assert.ok(has(validateContent(c), 'projects[0].title'));
});

test('dois projetos com o mesmo id é problema', () => {
  const c = copy();
  c.pt.projects[1].id = c.pt.projects[0].id;
  c.en.projects[1].id = c.en.projects[0].id;
  assert.ok(has(validateContent(c), 'Projeto repetido (pt): pt.projects[1].id'));
});

test('link sem https é problema', () => {
  const c = copy();
  c.pt.projects[0].repoUrl = 'http://x';
  assert.ok(has(validateContent(c), 'projects[0].repoUrl'));
});

test('link de contato visível com endereço inválido é problema', () => {
  const c = copy();
  for (const l of ['pt', 'en']) { c[l].contact.links[0].pending = false; c[l].contact.links[0].url = 'ftp://x'; }
  assert.ok(has(validateContent(c), 'contact.links[0].url'));
});

test('link de contato pendente e vazio não é problema', () => {
  const c = copy();
  for (const l of ['pt', 'en']) { c[l].contact.links[1].pending = true; c[l].contact.links[1].url = ''; }
  assert.deepEqual(validateContent(c), []);
});

test('texto provisório fora de item pendente é problema; dentro, não', () => {
  const c = copy();
  c.pt.contact.intro = 'Fale com [N] pessoas';
  assert.ok(has(validateContent(c), 'pt.contact.intro'));
  assert.deepEqual(validateContent(copy()), []); // o tópico [N] da Câmara está pendente
});

test('tema sem uma das chaves é problema', () => {
  const c = copy();
  delete c.theme.dark.glassStrong;
  assert.ok(has(validateContent(c), 'theme.dark.glassStrong'));
});

test('coverPaths lista capas e ilustração sem repetir', () => {
  const paths = coverPaths(CONTENT);
  assert.ok(paths.includes('assets/img/caderninho/hoje.png'));
  assert.ok(paths.includes(CONTENT.pt.hero.illustration.src));
  assert.equal(new Set(paths).size, paths.length);
});

test('cor do tema que quebraria o CSS é problema', () => {
  const c = copy();
  c.theme.light.bg = 'red;}body{display:none';
  assert.ok(has(validateContent(c), 'theme.light.bg'));
});

test('capa ou ilustração sem texto alternativo é problema', () => {
  const c = copy();
  c.en.projects[0].cover.alt = ' ';
  assert.ok(has(validateContent(c), 'en.projects[0].cover.alt'));
  const d = copy();
  d.pt.hero.illustration.alt = '';
  assert.ok(has(validateContent(d), 'pt.hero.illustration'));
});

test('tópico de experiência ou decisão técnica vazios são problema', () => {
  const c = copy();
  c.pt.experience[0].bullets[0].text = '';
  c.en.projects[0].decisions[0] = ' ';
  const problems = validateContent(c);
  assert.ok(has(problems, 'pt.experience[0].bullets[0].text'));
  assert.ok(has(problems, 'en.projects[0].decisions[0]'));
});

test('palavras em maiúsculas como TODOS não são texto provisório; TODO sozinho é', () => {
  const c = copy();
  c.pt.ui.tabs.projects.all = 'TODOS';
  assert.deepEqual(validateContent(c), []);
  c.pt.contact.intro = 'TODO: escrever';
  assert.ok(has(validateContent(c), 'pt.contact.intro'));
});

test('identificador de projeto sem espaços, aspas ou acentos', () => {
  const c = copy();
  c.pt.projects[0].id = c.en.projects[0].id = 'Meu "projeto"';
  assert.ok(has(validateContent(c), 'pt.projects[0].id'));
});

test('texto de botão ou título da interface vazio é problema', () => {
  const c = copy();
  c.en.ui.tabs.skills.tools = ' ';
  assert.ok(has(validateContent(c), 'en.ui.tabs.skills.tools'));
});

test('linha "o que eu faço" abaixo do nome não pode ficar vazia', () => {
  const c = copy();
  c.pt.hero.tagline = ' ';
  assert.ok(has(validateContent(c), 'pt.hero.tagline'));
});
