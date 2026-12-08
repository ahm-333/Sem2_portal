const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {transformSync} = require('esbuild');

const EXTRA_SCAN_FILES = {
  'study/db/lesson.html': ['js/lesson-workspace.js', 'js/lesson-practice.js']
};

function buildStudyStyles(root) {
  const config = {darkMode: 'class', content: [], safelist: [], theme: {extend: {}}};
  // Group pages with the same original CDN configuration; CSS still loads before the page paints.
  const groups = new Map();
  for (const folder of ['arch', 'db', 'ds', 'cg']) {
    const folderDir = path.join(root, 'study', folder);
    if (!fs.existsSync(folderDir)) continue;
    for (const name of fs.readdirSync(folderDir).filter(file => file.endsWith('.html')).sort()) {
      const file = `study/${folder}/${name}`;
      const html = fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
      if (!html.includes('../../css/study/')) continue;
      const metadata = html.match(/<script type="application\/json" data-study-tailwind>(.*?)<\/script>/)?.[1] || '{}';
      const extras = (EXTRA_SCAN_FILES[file] || []).filter(extra => fs.existsSync(path.join(root, extra)));
      const key = `${metadata}|${extras.join(',')}`;
      if (!groups.has(key)) groups.set(key, {metadata, extras, pages: []});
      groups.get(key).pages.push({file, output: `css/study/${folder}-${name.replace('.html', '.css')}`});
    }
  }
  const temp = path.join(root, 'node_modules/.cache/portal-study-styles');
  fs.mkdirSync(temp, {recursive: true});
  fs.mkdirSync(path.join(root, 'css/study'), {recursive: true});
  const input = path.join(temp, 'input.css');
  fs.writeFileSync(input, '@tailwind base;@tailwind components;@tailwind utilities;');
  let index = 0;
  for (const {metadata, extras, pages} of groups.values()) {
    const output = path.join(temp, `styles-${index}.css`);
    const configFile = path.join(temp, `config-${index++}.json`);
    const contentFiles = [
      ...pages.map(page => path.join(root, page.file)),
      ...extras.map(extra => path.join(root, extra))
    ];
    fs.writeFileSync(configFile, JSON.stringify({...config, ...JSON.parse(metadata), content: contentFiles}));
    const result = spawnSync(process.execPath, [require.resolve('tailwindcss/lib/cli.js'), '-c', configFile, '-i', input, '-o', output], {cwd: root, stdio: 'pipe'});
    if (result.status !== 0) throw new Error(result.stderr.toString());
    // Keep exact RGB values; Tailwind's optional color optimizer rounds some translucent colors.
    const rawCss = fs.readFileSync(output, 'utf8').replace(/\r\n/g, '\n');
    const css = transformSync(rawCss, {loader: 'css', minifyWhitespace: true, minifyIdentifiers: true, charset: 'utf8', legalComments: 'eof'}).code.replace(/\r\n/g, '\n');
    for (const page of pages) fs.writeFileSync(path.join(root, page.output), css);
  }
  console.log(`Study pages: ${[...groups.values()].reduce((sum, group) => sum + group.pages.length, 0)} static stylesheets; no runtime Tailwind compiler`);
}

module.exports = {buildStudyStyles};
