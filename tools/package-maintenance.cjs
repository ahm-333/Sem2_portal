// Build a minimal static outage/maintenance bundle into dist/ for fast Vercel deployment.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const output = path.join(root, 'dist');

function write(file, bytes) {
  const target = path.resolve(output, file);
  if (!target.startsWith(output + path.sep)) {
    throw new Error('Invalid output path: ' + file);
  }
  fs.mkdirSync(path.dirname(target), {recursive: true});
  fs.writeFileSync(target, bytes);
}

function packageMaintenance() {
  const marker = path.join(output, '.portal-build');
  if (fs.existsSync(output)) {
    if (fs.lstatSync(output).isSymbolicLink() || !fs.existsSync(marker)) {
      throw new Error('Refusing to replace an unowned dist directory');
    }
    fs.rmSync(output, {recursive: true, force: true});
  }
  fs.mkdirSync(output, {recursive: true});
  write('.portal-build', 'sem2-portal maintenance output\n');

  const html = fs.readFileSync(path.join(root, 'maintenance.html'), 'utf8').replace(/\r\n/g, '\n');
  const htmlBytes = Buffer.from(html, 'utf8');
  write('index.html', htmlBytes);
  write('maintenance.html', htmlBytes);
  write('404.html', htmlBytes);

  for (const icon of ['favicon.svg', 'favicon.ico', 'favicon-96x96.png', 'apple-touch-icon.png']) {
    const src = path.join(root, icon);
    if (fs.existsSync(src)) {
      write(icon, fs.readFileSync(src));
    }
  }

  const fontsDir = path.join(root, 'css', 'fonts');
  if (fs.existsSync(fontsDir)) {
    for (const entry of fs.readdirSync(fontsDir, {withFileTypes: true})) {
      if (entry.isFile() && /\.(?:css|woff2?)$/i.test(entry.name)) {
        write(`css/fonts/${entry.name}`, fs.readFileSync(path.join(fontsDir, entry.name)));
      }
    }
  }

  console.log(`Maintenance release written to ${output}`);
}

if (require.main === module) packageMaintenance();
module.exports = {packageMaintenance};
