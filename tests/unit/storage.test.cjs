const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const vm = require('node:vm');
const {root} = require('../support/portal.cjs');

// A browser store that can refuse writes, and the events another tab would send.
function setup(initial) {
  const saved = new Map(Object.entries(initial));
  const listeners = [];
  const control = {isFull: false};
  const change = action => {
    if (control.isFull) throw new Error('Quota');
    action();
  };
  const localStorage = {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => change(() => saved.set(key, String(value))),
    removeItem: key => change(() => saved.delete(key))
  };
  const window = vm.createContext({localStorage, addEventListener: (type, listener) => listeners.push(listener)});
  window.window = window;
  vm.runInContext(fs.readFileSync(path.join(root, 'js/shared/storage.js'), 'utf8'), window);
  const fromOtherTab = (key, newValue) => listeners.forEach(listener => listener({key, newValue, storageArea: localStorage}));
  return {storage: window.PortalStorage, saved, control, fromOtherTab};
}

test('a value that could not be saved stays for this visit', () => {
  const {storage, control} = setup({key: 'old'});
  control.isFull = true;
  assert.equal(storage.setItem('key', 'new'), false);
  assert.equal(storage.getItem('key'), 'new');
  assert.equal(storage.removeItem('key'), false);
  assert.equal(storage.getItem('key'), null);
});

test('a change from another tab replaces the unsaved value', () => {
  const {storage, saved, control, fromOtherTab} = setup({key: 'old'});
  control.isFull = true;
  storage.setItem('key', 'unsaved');
  control.isFull = false;
  saved.set('key', 'remote');
  fromOtherTab('key', 'remote');
  assert.equal(storage.getItem('key'), 'remote');
});

test('clearing the store in another tab clears unsaved values too', () => {
  const {storage, saved, control, fromOtherTab} = setup({});
  control.isFull = true;
  storage.setItem('key', 'unsaved');
  saved.clear();
  fromOtherTab(null, null);
  assert.equal(storage.getItem('key'), null);
});

test('removing a value removes it from the browser', () => {
  const {storage, saved} = setup({key: 'old'});
  assert.equal(storage.removeItem('key'), true);
  assert.equal(storage.getItem('key'), null);
  assert.equal(saved.has('key'), false);
});
