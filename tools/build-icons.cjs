/* Bundles only the Lucide icons that the site can show, as js/vendor/lucide.min.js. */
const fs = require('node:fs');
const path = require('node:path');
const {buildSync} = require('esbuild');

const OUTPUT = 'js/vendor/lucide.min.js';

function filesIn(directory, pattern) {
  return fs.readdirSync(directory, {withFileTypes: true, recursive: true})
    .filter(entry => entry.isFile() && pattern.test(entry.name))
    .map(entry => path.join(entry.parentPath, entry.name));
}

// A page's scripts, including the files its config names and loads on demand.
function scriptsOf(page) {
  const folder = path.dirname(page);
  const found = new Set();
  const visit = (text, pattern) => {
    for (const [, name] of text.matchAll(pattern)) {
      const file = path.resolve(folder, name);
      if (found.has(file) || !fs.existsSync(file)) continue;
      found.add(file);
      visit(fs.readFileSync(file, 'utf8'), /'([\w./-]+\.js)'/g);
    }
  };
  visit(fs.readFileSync(page, 'utf8'), /<script[^>]*\bsrc="([^"?]+)/g);
  return [...found];
}

function iconSources(root) {
  const pages = [
    path.join(root, 'index.html'),
    path.join(root, 'subject.html'),
    ...filesIn(path.join(root, 'study'), /\.html$/)
  ].filter(page => fs.readFileSync(page, 'utf8').includes('vendor/lucide.min.js'));
  return new Set([...pages, ...pages.flatMap(scriptsOf)].filter(file => !/[\\/](?:vendor|generated)[\\/]/.test(file)));
}

function buildIcons(root) {
  const available = require('lucide').icons;
  const names = new Set();
  // Icon names also travel through data and variables, so every word is compared with the icon list.
  for (const file of iconSources(root)) {
    for (const [word] of fs.readFileSync(file, 'utf8').matchAll(/\b[a-z]+(?:-[a-z0-9]+)*\b/g)) {
      const name = word.replace(/(^|-)(\w)/g, (_, dash, letter) => letter.toUpperCase());
      if (available[name]) names.add(name);
    }
  }
  const icons = [...names].sort().join(',');
  const outfile = path.join(root, OUTPUT);
  fs.mkdirSync(path.dirname(outfile), {recursive: true});
  buildSync({
    stdin: {
      contents: `import {createIcons as render, ${icons}} from 'lucide';
        const icons = {${icons}};
        export function createIcons(options = {}) { render({icons, ...options}); }
        export {icons};`,
      resolveDir: path.resolve(__dirname, '..'),
      sourcefile: 'portal-icons.mjs'
    },
    bundle: true,
    format: 'iife',
    globalName: 'lucide',
    platform: 'browser',
    target: 'es2020',
    minify: true,
    charset: 'utf8',
    legalComments: 'eof',
    outfile
  });
  console.log(`Icons: ${names.size} from Lucide, ${fs.statSync(outfile).size} bytes`);
}

module.exports = {buildIcons};
