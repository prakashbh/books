const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'data/books.json'), 'utf8'));
fs.writeFileSync(path.join(root, 'data/books.js'), '// Generated from books.json by scripts/build-catalog.cjs.\nwindow.bookCatalog = ' + JSON.stringify(catalog, null, 2) + ';\n');
