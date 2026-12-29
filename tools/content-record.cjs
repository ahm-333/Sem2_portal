/* The record of what the site teaches: a fingerprint of every explanation, question file and folder of slide pictures.
 *
 *   npm test                 compares the site with the record, so that no text or answer changes by accident
 *   npm run content:accept   records the present content, after a change that was intended
 */
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const RECORD = 'tests/content-record.json';
const DATA_FILES = /^(?:js\/data\/lecture-explanations-data|study\/\w+\/data\/[\w-]+|study\/ds\/(?:question-bank-data|quiz-data-extra)|education-preview\/os\/(?:lesson-data|units\/os-\d\d))\.js$/;
// Pages that carry their explanation themselves.
const LESSON_PAGES = /^study\/(?:arch|cg|db|ds)\/(?:chapter|lecture)-\d+\.html$/;
const SLIDE_PICTURES = 'materials/slides';

const digest = value => crypto.createHash('sha256').update(value).digest('hex').slice(0, 20);
const dataFingerprint = text => digest(text.replaceAll('\r\n', '\n'));

// Everything between the tags counts; the links to stylesheets and scripts, comments and spaces do not.
const pageFingerprint = html => digest(html
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<style\b[\s\S]*?<\/style>/gi, '')
  .replace(/<script\b[^>]*\bsrc=[^>]*><\/script>/gi, '')
  .replace(/<(?:link|meta)\b[^>]*>/gi, '')
  .replace(/\s+/g, ' ')
  .trim());

function filesIn(root, folder) {
  return fs.readdirSync(path.join(root, folder), {recursive: true, withFileTypes: true})
    .filter(entry => entry.isFile())
    .map(entry => path.relative(root, path.join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
    .sort();
}

function pictureFolders(root) {
  const folders = {};
  for (const file of filesIn(root, SLIDE_PICTURES)) {
    const folder = path.posix.dirname(file);
    folders[folder] = `${folders[folder] || ''}${path.posix.basename(file)} ${digest(fs.readFileSync(path.join(root, file)))}\n`;
  }
  return Object.fromEntries(Object.entries(folders).map(([folder, list]) => [folder, digest(list)]));
}

function readContent(root) {
  const read = file => fs.readFileSync(path.join(root, file), 'utf8');
  const content = {};
  for (const file of ['education-preview/os', 'js/data', 'study'].flatMap(folder => filesIn(root, folder))) {
    if (DATA_FILES.test(file)) content[file] = dataFingerprint(read(file));
    else if (LESSON_PAGES.test(file)) content[file] = pageFingerprint(read(file));
  }
  return {...content, ...pictureFolders(root)};
}

function compareContent(recorded, present) {
  const differences = [];
  for (const [name, fingerprint] of Object.entries(recorded)) {
    if (!(name in present)) differences.push(`${name} is missing`);
    else if (present[name] !== fingerprint) differences.push(`${name} has changed`);
  }
  for (const name of Object.keys(present)) if (!(name in recorded)) differences.push(`${name} is new`);
  return differences;
}

if (require.main === module) {
  const root = path.resolve(__dirname, '..');
  const file = path.join(root, RECORD);
  const recorded = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const present = readContent(root);
  const differences = compareContent(recorded, present);
  fs.writeFileSync(file, `${JSON.stringify(present, null, 2)}\n`);
  console.log(differences.length ? differences.join('\n') : 'Nothing changed');
  console.log(`Recorded: ${Object.keys(present).length} files and folders`);
}

module.exports = {RECORD, compareContent, dataFingerprint, pageFingerprint, readContent};
