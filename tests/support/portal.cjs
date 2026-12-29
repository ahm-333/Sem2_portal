/* Runs the portal's own scripts without a browser, with a storage and events the test can look into.
 *
 *   const {window, load, saved, events} = portal({saved: {sem2_portal_theme: 'light'}});
 *   load(...STUDY_SCRIPTS);
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../..');

// The modules behind progress, resume and backup, in the order the pages load them.
const STUDY_SCRIPTS = [
  'js/data/course-settings.js',
  'js/data/generated/study-catalog.js',
  'js/data/study-modules.js',
  'js/shared/content-catalog.js',
  'js/shared/content-links.js',
  'js/shared/study-state.js',
  'js/shared/study-progress.js',
  'js/shared/practice-store.js',
  'js/shared/study-backup.js',
  'js/shared/study-recorder.js'
];

function createStorage(saved, {denyRead, denyWrite}) {
  const refuse = isDenied => {
    if (isDenied) throw new Error('Storage denied');
  };
  return {
    get length() {
      return saved.size;
    },
    key: index => [...saved.keys()][index] ?? null,
    getItem(key) {
      refuse(denyRead);
      return saved.get(key) ?? null;
    },
    setItem(key, value) {
      refuse(denyWrite);
      saved.set(key, String(value));
    },
    removeItem(key) {
      refuse(denyWrite);
      saved.delete(key);
    }
  };
}

function portal({saved: initial = {}, ...access} = {}) {
  const saved = new Map(Object.entries(initial));
  const events = [];
  const attributes = {};
  const window = vm.createContext({
    console,
    URL,
    URLSearchParams,
    TextDecoder,
    TextEncoder,
    setTimeout,
    clearTimeout,
    localStorage: createStorage(saved, access),
    CustomEvent: class {
      constructor(type, {detail} = {}) {
        Object.assign(this, {type, detail});
      }
    },
    addEventListener() {},
    dispatchEvent: event => events.push(event),
    document: {
      baseURI: 'https://example.test/Sem2_portal/',
      documentElement: {
        dataset: {},
        classList: {add() {}, remove() {}, toggle() {}},
        setAttribute(name, value) {
          attributes[name] = value;
        }
      },
      addEventListener() {},
      getElementById: () => null,
      querySelector: () => null,
      querySelectorAll: () => []
    }
  });
  window.window = window;
  const load = (...files) => {
    for (const file of files) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), window, {filename: path.join(root, file)});
  };
  load('js/shared/storage.js', 'js/data/courses-data.js', 'js/data/schedule-data.js', 'js/shared/student-profile.js');
  return {window, load, saved, events, attributes};
}

module.exports = {portal, root, STUDY_SCRIPTS};
