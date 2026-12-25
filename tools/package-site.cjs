// Publish only runtime assets. Repository metadata, automation, research and tests stay private.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {transformSync} = require('esbuild');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex').slice(0, 12);

const EXCLUDED_RUNTIME_FILES = new Set([
  'js/vendor/three/three.core.js',
  'js/vendor/three/three.module.js',
  'js/vendor/three/LICENSE',
  'css/tailwind-input.css',
  'css/rift-intro.css',
  'css/enhancements.css',
  'js/rift-intro.js',
  'js/a1-cursor.js'
]);

const TEXT_FILE_RE = /(?:\.(?:html|js|css|svg|json|webmanifest|txt|cpp)|LICENSE)$/i;
const MINIFY_JS_RE = /^(?:js\/(?!vendor\/).+\.js|study\/ds\/(?:question-bank(?:-data)?|lesson|codes|codes-diagrams|quiz|quiz-data-adapter|quiz-data-extra|quiz-diagrams)\.js|study\/ds\/data\/.+\.js|study\/cg\/(?:chapter-[123]|lesson|summary|quiz|line-mastery|circle-mastery|transform-2d-lab|transform-2d-mastery|transform-3d-lab|transform-3d-mastery)\.js|study\/cg\/data\/.+\.js|education-preview\/os\/(?:(?:lesson-data|lesson-loader|lesson|course-catalog|visuals)\.js|units\/os-\d\d\.js))$/;
const MINIFY_CSS_RE = /^(?:css\/(?!vendor\/|fonts\/).+\.css|study\/.+\.css|education-preview\/os\/style\.css)$/;

const BUNDLED_PAGES = [
  {page: 'index.html', name: 'home', assetPrefix: ''},
  {page: 'subject.html', name: 'subject', assetPrefix: ''},
  {page: 'study/db/lesson.html', name: 'db-lesson', assetPrefix: '../../'}
];

function walk(directory) {
  return fs.readdirSync(path.join(root, directory), {withFileTypes: true})
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap(entry => {
      if (entry.name.startsWith('.')) return [];
      const file = directory + '/' + entry.name;
      if (entry.isSymbolicLink()) throw new Error('Linked runtime source: ' + file);
      return entry.isDirectory() ? walk(file) : [file];
    });
}

function runtime(file) {
  if (EXCLUDED_RUNTIME_FILES.has(file)) return false;
  return /^(?:css|js)\//.test(file) && /(?:\.(?:js|css|woff2?|ttf|svg)|LICENSE|OFL\.txt|GSAP-NOTICE\.txt)$/.test(file)
    || /^materials\//.test(file) && /\.(?:pdf|pptx|cpp|png|jpe?g|webp|svg)$/i.test(file)
    || /^study\//.test(file) && /\.(?:html|css|js|png|jpe?g|webp|svg|woff2?)$/i.test(file)
    || /^education-preview\/os\/(?:index\.html|style\.css|(?:lesson|lesson-data|course-catalog|lesson-loader|visuals)\.js|units\/os-\d\d\.js|sources\/(?:ch\d\/)?slide-\d\d\.png)$/.test(file);
}

function readLfText(filePath) {
  return fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
}

function prepareRuntimeBytes(file) {
  const fullPath = path.join(root, file);
  if (MINIFY_JS_RE.test(file)) {
    const code = transformSync(readLfText(fullPath), {
      loader: 'js',
      target: 'es2020',
      minify: true,
      charset: 'utf8',
      legalComments: 'eof'
    }).code.replace(/\r\n/g, '\n');
    return Buffer.from(code, 'utf8');
  }
  if (MINIFY_CSS_RE.test(file)) {
    const css = transformSync(readLfText(fullPath), {
      loader: 'css',
      minifyWhitespace: true,
      minifyIdentifiers: true,
      charset: 'utf8',
      legalComments: 'eof'
    }).code.replace(/\r\n/g, '\n');
    return Buffer.from(css, 'utf8');
  }
  if (TEXT_FILE_RE.test(file)) {
    return Buffer.from(readLfText(fullPath), 'utf8');
  }
  return fs.readFileSync(fullPath);
}

function write(targetOutput, file, bytes) {
  const target = path.resolve(targetOutput, file);
  if (!target.startsWith(targetOutput + path.sep)) throw new Error('Invalid output: ' + file);
  fs.mkdirSync(path.dirname(target), {recursive: true});
  fs.writeFileSync(target, bytes);
}

function resolvePageAsset(page, href) {
  const resolved = path.resolve(path.dirname(path.join(root, page)), href);
  if (!resolved.startsWith(root + path.sep)) {
    throw new Error(`Invalid asset reference '${href}' in ${page}`);
  }
  return resolved;
}

function packageSite(options = {}) {
  const targetOutput = options.outputDir ? path.resolve(options.outputDir) : output;
  const targetMarker = path.join(targetOutput, '.portal-build');
  if (fs.existsSync(targetOutput)) {
    if (fs.lstatSync(targetOutput).isSymbolicLink() || !fs.existsSync(targetMarker)) {
      throw new Error('Refusing to replace an unowned dist directory');
    }
    // targetOutput is a verified, marker-owned static output directory.
    fs.rmSync(targetOutput, {recursive: true, force: true});
  }
  fs.mkdirSync(targetOutput, {recursive: true});
  write(targetOutput, '.portal-build', 'sem2-portal static output\n');

  const files = ['css', 'js', 'materials', 'study', 'education-preview/os'].flatMap(walk).filter(runtime);
  for (const file of files) {
    write(targetOutput, file, prepareRuntimeBytes(file));
  }

  for (const file of ['favicon.svg', 'favicon.ico', 'favicon-96x96.png', 'apple-touch-icon.png', 'site.webmanifest', 'web-app-manifest-192x192.png', 'web-app-manifest-512x512.png']) {
    write(targetOutput, file, TEXT_FILE_RE.test(file) ? Buffer.from(readLfText(path.join(root, file)), 'utf8') : fs.readFileSync(path.join(root, file)));
  }

  for (const {page, name, assetPrefix} of BUNDLED_PAGES) {
    let html = readLfText(path.join(root, page));
    // Only repository-relative scripts belong in our bundle. Platform endpoints
    // such as /_vercel/insights/script.js must stay as separate script tags.
    const scripts = [...html.matchAll(/<script defer src="([^"?]+)(?:\?[^"]*)?"><\/script>/g)]
      .filter(match => !/^(?:\/|[a-z][\w+.-]*:)/i.test(match[1]));
    const css = [...html.matchAll(/<link rel="stylesheet" href="([^"?]+)(?:\?[^"]*)?">/g)]
      .filter(match => !/^(?:\/|[a-z][\w+.-]*:)/i.test(match[1]) && !/^(?:\.\.\/)*css\/fonts\//.test(match[1]));

    const javascript = transformSync(
      scripts.map(match => readLfText(resolvePageAsset(page, match[1]))).join('\n;\n'),
      {loader: 'js', target: 'es2020', minify: true, charset: 'utf8', legalComments: 'eof'}
    ).code.replace(/\r\n/g, '\n');

    const stylesheet = transformSync(
      css.map(match => readLfText(resolvePageAsset(page, match[1]))).join('\n'),
      {loader: 'css', minify: true, charset: 'utf8', legalComments: 'inline'}
    ).code.replace(/\r\n/g, '\n');

    const jsFile = `assets/${name}.${hash(javascript)}.js`;
    // assets/ has the same depth as css/, so existing ../favicon.svg URLs and ../ root-relative loaders retain their meaning.
    const cssFile = `assets/${name}.${hash(stylesheet)}.css`;
    write(targetOutput, jsFile, javascript);
    write(targetOutput, cssFile, stylesheet);

    scripts.forEach((match, index) => {
      html = html.replace(match[0], index === 0 ? `<script defer src="${assetPrefix}${jsFile}"></script>` : '');
    });
    css.forEach((match, index) => {
      html = html.replace(match[0], index === 0 ? `<link rel="stylesheet" href="${assetPrefix}${cssFile}">` : '');
    });
    write(targetOutput, page, html);
    console.log(`${page}: one deferred JS bundle (${Buffer.byteLength(javascript)} bytes), one style bundle (${Buffer.byteLength(stylesheet)} bytes)`);
  }
  console.log(`Static release written to ${targetOutput}`);
}

if (require.main === module) packageSite();
module.exports = {packageSite, runtime, EXCLUDED_RUNTIME_FILES};
