const assert = require('node:assert/strict');
const {test} = require('node:test');
const {portal} = require('../support/portal.cjs');

function themed(options) {
  const {window, load} = portal(options);
  load('js/shared/theme.js');
  return {theme: window.PortalTheme, shown: () => window.document.documentElement.dataset.theme};
}

test('the site opens light until the student picks another mode', () => {
  for (const saved of [{}, {sem2_portal_theme: 'unknown'}]) {
    const {theme, shown} = themed({saved});
    assert.equal(theme.getTheme(), 'light');
    assert.equal(shown(), 'light');
  }
  assert.equal(themed({saved: {sem2_portal_theme: 'reading'}}).shown(), 'reading');
});

test('the mode still changes for this visit when the browser refuses to save', () => {
  const {theme, shown} = themed({denyRead: true, denyWrite: true});
  theme.setTheme('reading');
  assert.equal(theme.getTheme(), 'reading');
  assert.equal(shown(), 'reading');
});

test('the page is told when the mode changes, and only then', () => {
  const {window, load, events} = portal();
  load('js/shared/theme.js');
  const changes = () => events.filter(({type}) => type === 'portal:theme-changed').length;
  const before = changes();
  window.PortalTheme.setTheme('dark');
  assert.equal(changes(), before + 1);
  window.PortalTheme.setTheme('dark');
  assert.equal(changes(), before + 1);
});
