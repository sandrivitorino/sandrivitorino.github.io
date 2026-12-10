const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const CONTENT = require('../js/content.js');
const { sameShape, projectsForTab, visible } = require('../js/content-helpers.js');

const root = path.join(__dirname, '..');
const LANGS = ['pt', 'en'];

test('PT e EN têm a mesma estrutura', () => {
  assert.deepEqual(sameShape(CONTENT.pt, CONTENT.en), []);
});

test('Destaques são Caderninho, Worklog e Delivery SaaS, nessa ordem', () => {
  for (const lang of LANGS) {
    assert.deepEqual(projectsForTab(CONTENT[lang].projects, 'featured').map((p) => p.id), ['caderninho', 'worklog', 'delivery-saas']);
  }
});

test('Quem Saiu? aparece em Todos e não em Destaques', () => {
  const ids = (tab) => projectsForTab(CONTENT.pt.projects, tab).map((p) => p.id);
  assert.ok(ids('all').includes('quem-saiu'));
  assert.ok(!ids('featured').includes('quem-saiu'));
});

test('links de código só para repositórios públicos de sandrivitorino', () => {
  for (const lang of LANGS) {
    for (const p of CONTENT[lang].projects) {
      if (p.repoUrl !== null) assert.ok(p.repoUrl.startsWith('https://github.com/sandrivitorino/'), p.id);
    }
    for (const id of ['worklog', 'delivery-saas', 'quem-saiu']) {
      assert.equal(CONTENT[lang].projects.find((p) => p.id === id).repoUrl, null, id);
    }
  }
});

test('toda capa existe e tem texto alternativo', () => {
  for (const lang of LANGS) {
    for (const p of CONTENT[lang].projects) {
      if (!p.cover) continue;
      assert.ok(fs.existsSync(path.join(root, p.cover.src)), p.cover.src);
      assert.ok(p.cover.alt.trim().length > 0, p.id);
    }
    const ill = CONTENT[lang].hero.illustration;
    assert.ok(fs.existsSync(path.join(root, ill.src)), ill.src);
    assert.ok(ill.alt.trim().length > 0);
  }
});

test('nenhum texto provisório fora de itens pendentes', () => {
  const bad = [];
  (function walk(node, where) {
    if (Array.isArray(node)) return node.forEach((c, i) => walk(c, `${where}[${i}]`));
    if (node && typeof node === 'object') {
      if (node.pending === true) return;
      return Object.keys(node).forEach((k) => walk(node[k], `${where}.${k}`));
    }
    if (typeof node === 'string' && (/TODO|\[N\]/.test(node) || /lorem/i.test(node))) bad.push(where);
  })(CONTENT, 'CONTENT');
  assert.deepEqual(bad, []);
});

test('textos da apresentação são os aprovados', () => {
  assert.equal(CONTENT.pt.hero.greeting, 'Olá, eu sou Sandrine.');
  assert.deepEqual(CONTENT.pt.hero.paragraphs, [
    'Sou estudante de **Engenharia de Software** (formatura em dezembro de 2026) e crio **sistemas que resolvem problemas reais de pequenos comércios**.',
    'Meu projeto principal, o **Caderninho**, substituiu o caderno de fiado do açougue da minha família: faz as contas, avisa quem vence no dia e cobra pelo WhatsApp em dois toques. Trabalho principalmente com **Java e Spring Boot**.',
  ]);
  assert.equal(CONTENT.en.hero.greeting, "Hi, I'm Sandrine.");
  assert.deepEqual(CONTENT.en.hero.paragraphs, [
    "I'm a **Software Engineering** student (graduating December 2026) who builds **software that solves real problems for small businesses**.",
    "My main project, **Caderninho**, replaced the paper store-credit notebook at my family's butcher shop: it does the math, flags who is due today, and sends payment reminders over WhatsApp in two taps. I work mainly with **Java and Spring Boot**.",
  ]);
});

test('experiência tem os seis tópicos aprovados visíveis', () => {
  assert.equal(visible(CONTENT.pt.experience[0].bullets).length, 6);
});
