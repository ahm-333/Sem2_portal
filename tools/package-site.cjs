/* npm run package: writes the public site to dist/. Tests, tools and documents stay private. */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {transformSync} = require('esbuild');

const root = path.resolve(__dirname, '..');
const MARKER = '.portal-build';

// Folder -> the files in it that the site serves.
const PUBLIC_FILES = [
  [/^(?:css|js)\//, /(?:\.(?:js|css|woff2)|LICENSE|OFL\.txt)$/],
  [/^images\//, /\.(?:svg|webp|png)$/],
  [/^materials\//, /\.(?:pdf|pptx|cpp|png|jpe?g|webp|svg)$/i],
  [/^study\//, /\.(?:html|css|js|png|jpe?g|webp|svg|woff2)$/i],
  [/^education-preview\/os\//, /\/(?:index\.html|style\.css|(?:lesson|lesson-data|course-catalog|lesson-loader|visuals)\.js|units\/os-\d\d\.js|sources\/(?:ch\d\/)?slide-\d\d\.png)$/]
];
const ROOT_FILES = [
  'favicon.svg', 'favicon.ico', 'favicon-96x96.png', 'apple-touch-icon.png', 'site.webmanifest',
  'web-app-manifest-192x192.png', 'web-app-manifest-512x512.png'
];
const BUILD_INPUTS = ['css/tailwind-input.css'];
const TEXT_FILE = /(?:\.(?:html|js|css|svg|json|webmanifest|txt|cpp)|LICENSE)$/i;

// These pages get one script file and one stylesheet each.
const BUNDLED_PAGES = {
  'index.html': 'portal',
  'subject.html': 'portal',
  'study/db/lesson.html': 'db-lesson',
  'study/cg/lesson.html': 'cg-lesson',
  'study/cg/quiz.html': 'cg-quiz',
  'study/cg/summary.html': 'cg-summary',
  'study/ds/lesson.html': 'ds-lesson',
  'study/ds/quiz.html': 'ds-quiz',
  'study/ds/codes.html': 'ds-codes',
  'study/rw/lesson.html': 'rw-lesson'
};

const hash = text => crypto.createHash('sha256').update(text).digest('hex').slice(0, 12);
const readLf = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
const isRuntime = file => !BUILD_INPUTS.includes(file) && PUBLIC_FILES.some(([folder, name]) => folder.test(file) && name.test(file));

function walk(folder) {
  return fs.readdirSync(path.join(root, folder), {withFileTypes: true})
    .sort((a, b) => a.name.localeCompare(b.name))
    .filter(entry => !entry.name.startsWith('.'))
    .flatMap(entry => {
      const file = `${folder}/${entry.name}`;
      if (entry.isSymbolicLink()) throw new Error(`Linked runtime source: ${file}`);
      return entry.isDirectory() ? walk(file) : [file];
    });
}

const minifyScript = code => transformSync(code, {loader: 'js', target: 'es2020', minify: true, charset: 'utf8', legalComments: 'eof'}).code;
// Rule merging is left out: it can reorder declarations that the cascade depends on.
const minifyStyle = css => transformSync(css, {loader: 'css', minifyWhitespace: true, minifyIdentifiers: true, charset: 'utf8', legalComments: 'eof'}).code;

function publicBytes(file) {
  const isOurs = !file.includes('/vendor/') && !file.startsWith('css/fonts/');
  if (isOurs && file.endsWith('.js')) return minifyScript(readLf(file));
  if (isOurs && file.endsWith('.css')) return minifyStyle(readLf(file));
  return TEXT_FILE.test(file) ? readLf(file) : fs.readFileSync(path.join(root, file));
}

// A stylesheet's own links are relative to its folder; the bundle lives in assets/.
function moveToAssets(css, file) {
  return css.replace(/url\((["']?)(?!data:|https?:|#)([^"')]+)\1\)/g, (_, quote, target) => {
    const source = path.posix.join(path.posix.dirname(file), target);
    return `url(${quote}${path.posix.relative('assets', source)}${quote})`;
  });
}

function bundlePage(page, name) {
  const html = readLf(page);
  const folder = path.posix.dirname(page);
  const assets = path.posix.relative(folder, 'assets');
  const isLocal = href => !/^(?:\/|[a-z][\w+.-]*:)/i.test(href);
  const sourceOf = href => path.posix.normalize(path.posix.join(folder, href));
  const linksOf = (pattern, accepts) => [...html.matchAll(pattern)].filter(([, href]) => isLocal(href) && accepts(sourceOf(href)));

  const scripts = linksOf(/<script defer src="([^"?]+)"><\/script>/g, () => true);
  // Font files keep their own caching, so their stylesheets stay separate.
  const styles = linksOf(/<link rel="stylesheet" href="([^"?]+)">/g, file => !file.startsWith('css/fonts/'));

  const script = minifyScript(scripts.map(([, href]) => readLf(sourceOf(href))).join('\n;\n'));
  const style = minifyStyle(styles.map(([, href]) => moveToAssets(readLf(sourceOf(href)), sourceOf(href))).join('\n'));
  const files = {
    [`assets/${name}.${hash(script)}.js`]: script,
    [`assets/${name}.${hash(style)}.css`]: style
  };
  const [scriptFile, styleFile] = Object.keys(files).map(file => `${assets}/${path.posix.basename(file)}`);

  let output = html;
  scripts.forEach(([tag], index) => { output = output.replace(tag, index ? '' : `<script defer src="${scriptFile}"></script>`); });
  styles.forEach(([tag], index) => { output = output.replace(tag, index ? '' : `<link rel="stylesheet" href="${styleFile}">`); });
  files[page] = output;
  console.log(`${page}: ${scripts.length} scripts and ${styles.length} stylesheets in ${Buffer.byteLength(script)} + ${Buffer.byteLength(style)} bytes`);
  return files;
}

// Only a folder this tool created is ever replaced.
function prepareOutput(output) {
  if (fs.existsSync(output)) {
    const isOwned = !fs.lstatSync(output).isSymbolicLink() && fs.existsSync(path.join(output, MARKER));
    if (!isOwned) throw new Error('Refusing to replace an unowned dist directory');
    fs.rmSync(output, {recursive: true, force: true});
  }
  fs.mkdirSync(output, {recursive: true});
}

function packageSite({outputDir = path.join(root, 'dist')} = {}) {
  const output = path.resolve(outputDir);
  const write = (file, bytes) => {
    const target = path.join(output, file);
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, bytes);
  };
  prepareOutput(output);
  write(MARKER, 'sem2-portal static output\n');
  const files = ['css', 'js', 'images', 'materials', 'study', 'education-preview/os'].flatMap(walk).filter(isRuntime);
  for (const file of [...files, ...ROOT_FILES]) write(file, publicBytes(file));
  for (const [page, name] of Object.entries(BUNDLED_PAGES)) {
    for (const [file, bytes] of Object.entries(bundlePage(page, name))) write(file, bytes);
  }
  console.log(`Static release written to ${output}`);
}

if (require.main === module) packageSite();
module.exports = {packageSite, isRuntime};
