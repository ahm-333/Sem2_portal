// Keep Lucide's official SVG renderer and only ship icons used by runtime sources.
const fs = require('node:fs');
const path = require('node:path');
const {buildSync} = require('esbuild');
function sources(dir) {
  return fs.readdirSync(dir, {withFileTypes: true})
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap(entry => {
      if (entry.name === 'vendor') return [];
      const file = path.join(dir, entry.name);
      return entry.isDirectory() ? sources(file) : /\.(?:js|html)$/.test(file) ? [file] : [];
    });
}
function buildIcons(root) {
  const available = require('lucide').icons;
  const names = new Set();
  // Include string literals, so dynamically selected course/action icons are covered too.
  for (const file of ['index.html', 'subject.html', 'study/cg/lesson.html', 'study/cg/lesson.js', 'study/cg/line-mastery.html', 'study/cg/line-mastery.js', 'study/cg/circle-mastery.html', 'study/cg/circle-mastery.js', 'study/cg/transform-2d-lab.js', 'study/cg/transform-2d-mastery.html', 'study/cg/transform-2d-mastery.js', 'study/cg/transform-3d-lab.js', 'study/cg/transform-3d-mastery.html', 'study/cg/transform-3d-mastery.js', 'study/cg/summary.html', 'study/cg/summary.js', 'study/cg/quiz.html', 'study/cg/quiz.js', 'study/ds/lesson.html', 'study/ds/lesson.js', 'study/ds/codes.html', 'study/ds/codes.js', 'study/ds/codes-diagrams.js', 'study/ds/quiz.html', 'study/ds/quiz.js', 'study/ds/quiz-data-adapter.js', 'study/ds/quiz-data-extra.js', 'study/ds/quiz-diagrams.js', ...sources(path.join(root, 'js'))].map(file => path.resolve(root, file)).filter(file => fs.existsSync(file))) {
    const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
    for (const [name] of text.matchAll(/\b[a-z]+(?:-[a-z0-9]+)*\b/g)) {
      const exported = name.replace(/(^|-)(\w)/g, (_, prefix, letter) => letter.toUpperCase());
      if (available[exported]) names.add(exported);
    }
  }
  const icons = [...names].sort();
  const contents = `import {createIcons as render, ${icons.join(',')}} from 'lucide';
    const icons={${icons.join(',')}};
    export function createIcons(options={}) {render({icons,...options});}
    export {icons};`;
  const outFile = path.join(root, 'js/vendor/lucide.min.js');
  fs.mkdirSync(path.dirname(outFile), {recursive: true});
  buildSync({
    stdin: {contents, resolveDir: path.resolve(__dirname, '..'), sourcefile: 'portal-icons.mjs'},
    bundle: true,
    format: 'iife',
    globalName: 'lucide',
    platform: 'browser',
    target: 'es2020',
    minify: true,
    charset: 'utf8',
    legalComments: 'eof',
    outfile: outFile
  });
  console.log(`Lucide: ${icons.length} runtime icons, ${fs.statSync(outFile).size} bytes`);
}
module.exports = {buildIcons};
