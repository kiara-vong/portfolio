// Assembles the static HTML pages from pages/*.html + partials/*.html.
//
// Edit a shared partial once (e.g. partials/about-me.html) and rerun this
// script to update it everywhere it's used, instead of editing every page.
//
// Usage: node build.js
const fs = require('fs');
const path = require('path');

const PAGES_DIR = 'pages';
const PARTIALS_DIR = 'partials';
const INCLUDE_RE = /<!-- INCLUDE: (.+?) -->/g;

// Maps each page source to where its built output should be written.
const OUTPUTS = {
  'index.html': 'index.html',
  'ab-testing.html': 'ab-testing/index.html',
  'development.html': 'development/index.html',
  'the-room.html': 'the-room/index.html',
  'wallet.html': 'wallet/index.html',
};

for (const [pageFile, outputPath] of Object.entries(OUTPUTS)) {
  const src = fs.readFileSync(path.join(PAGES_DIR, pageFile), 'utf8');
  const built = src.replace(INCLUDE_RE, (match, partialName) => {
    const partialPath = path.join(PARTIALS_DIR, partialName);
    if (!fs.existsSync(partialPath)) {
      throw new Error(`${pageFile}: no such partial "${partialName}"`);
    }
    return fs.readFileSync(partialPath, 'utf8').replace(/\n$/, '');
  });
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, built);
  console.log(`built ${outputPath}`);
}
