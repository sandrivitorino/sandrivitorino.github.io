const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { existsExact } = require('../tools/files.js');

test('arquivo só existe se o nome bater exatamente, maiúsculas incluídas', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-'));
  fs.mkdirSync(path.join(dir, 'assets', 'img'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'assets', 'img', 'foto.JPG'), 'x');
  assert.equal(existsExact(dir, 'assets/img/foto.JPG'), true);
  assert.equal(existsExact(dir, 'assets/img/foto.jpg'), false);
  assert.equal(existsExact(dir, 'Assets/img/foto.JPG'), false);
  assert.equal(existsExact(dir, 'assets/img/nada.png'), false);
});
