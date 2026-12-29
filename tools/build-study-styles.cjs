/* The stylesheets of the study pages that are written with Tailwind classes.
 * A page names its stylesheet in css/study/ with a <link>; the pages that name the same file are compiled together. */
const fs = require('node:fs');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {transformSync} = require('esbuild');

// Scripts that add classes to a page after it loads.
const PAGE_SCRIPTS = {
  'study/db/lesson.html': ['js/lesson/lesson-workspace.js', 'js/lesson/lesson-practice.js']
};
const BASE_CONFIG = {darkMode: 'class', content: [], safelist: [], theme: {extend: {}}};

const readLf = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

function groupPages(root) {
  const groups = new Map();
  for (const folder of ['arch', 'cg', 'db', 'ds']) {
    for (const name of fs.readdirSync(path.join(root, 'study', folder)).filter(file => file.endsWith('.html')).sort()) {
      const page = `study/${folder}/${name}`;
      const html = readLf(path.join(root, page));
      const output = html.match(/href="\.\.\/\.\.\/(css\/study\/[\w-]+\.css)"/)?.[1];
      if (!output) continue;
      const settings = html.match(/<script type="application\/json" data-study-tailwind>(.*?)<\/script>/)?.[1] || '{}';
      if (!groups.has(output)) groups.set(output, {output, settings, content: []});
      const group = groups.get(output);
      if (group.settings !== settings) throw new Error(`${page} has other Tailwind settings than the pages it shares ${output} with`);
      group.content.push(page, ...PAGE_SCRIPTS[page] || []);
    }
  }
  return [...groups.values()];
}

function compile(root, cache, {output, settings, content}) {
  const name = path.basename(output, '.css');
  const input = path.join(cache, 'input.css');
  const compiled = path.join(cache, `${name}.css`);
  const config = path.join(cache, `${name}.json`);
  fs.writeFileSync(input, '@tailwind base;@tailwind components;@tailwind utilities;');
  fs.writeFileSync(config, JSON.stringify({...BASE_CONFIG, ...JSON.parse(settings), content: content.map(file => path.join(root, file))}));
  const result = spawnSync(process.execPath, [require.resolve('tailwindcss/lib/cli.js'), '-c', config, '-i', input, '-o', compiled], {cwd: root, stdio: 'pipe'});
  if (result.status !== 0) throw new Error(result.stderr.toString());
  // Tailwind's own minifier rounds some translucent colours, so only spaces and names are shortened.
  return transformSync(readLf(compiled), {loader: 'css', minifyWhitespace: true, minifyIdentifiers: true, charset: 'utf8', legalComments: 'eof'}).code;
}

function buildStudyStyles(root) {
  const cache = path.join(root, 'node_modules/.cache/portal-study-styles');
  const groups = groupPages(root);
  fs.mkdirSync(cache, {recursive: true});
  fs.mkdirSync(path.join(root, 'css/study'), {recursive: true});
  for (const group of groups) fs.writeFileSync(path.join(root, group.output), compile(root, cache, group));
  console.log(`Study pages: ${groups.length} stylesheets`);
}

module.exports = {buildStudyStyles};
