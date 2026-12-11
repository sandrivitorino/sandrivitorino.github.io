// Confere se um arquivo existe com o nome EXATO (maiúsculas e minúsculas incluídas).
// O Windows não diferencia "foto.JPG" de "foto.jpg", mas o servidor do site diferencia:
// sem esta checagem, a imagem aparece no seu computador e some no site publicado.
const fs = require('node:fs');
const path = require('node:path');

function existsExact(root, relative) {
  let dir = root;
  for (const part of relative.split('/')) {
    let names;
    try { names = fs.readdirSync(dir); } catch (e) { return false; }
    if (!names.includes(part)) return false;
    dir = path.join(dir, part);
  }
  return true;
}

module.exports = { existsExact };
