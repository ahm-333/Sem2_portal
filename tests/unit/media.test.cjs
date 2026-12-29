const assert = require('node:assert/strict');
const {test} = require('node:test');
const {portal} = require('../support/portal.cjs');

function media() {
  const {window, load} = portal();
  load('js/shared/media.js');
  return window.PortalMedia;
}

test('addresses that could run code are refused, and the site\'s own files are kept', () => {
  const {safeURL} = media();
  for (const unsafe of ['javascript:alert(1)', 'data:text/html,bad', 'vbscript:bad', '', '#', '  #  ', null, 12]) {
    assert.equal(safeURL(unsafe), '', String(unsafe));
  }
  assert.equal(safeURL('materials/test.pdf'), 'https://example.test/Sem2_portal/materials/test.pdf');
  assert.equal(safeURL('#main'), 'https://example.test/Sem2_portal/#main');
});

test('YouTube and Drive links open in the provider\'s own player', () => {
  const {embedURL} = media();
  const players = {
    'https://youtu.be/abc_123?si=ignored': 'https://www.youtube.com/embed/abc_123?autoplay=1',
    'https://youtu.be/abc_123/': 'https://www.youtube.com/embed/abc_123?autoplay=1',
    'https://m.youtube.com/watch?v=xyz': 'https://www.youtube.com/embed/xyz?autoplay=1',
    'https://www.youtube.com/shorts/xyz/': 'https://www.youtube.com/embed/xyz?autoplay=1',
    'https://www.youtube.com/playlist?list=PL123': 'https://www.youtube.com/embed/videoseries?list=PL123&autoplay=1',
    'https://drive.google.com/file/d/drive123/view?usp=sharing': 'https://drive.google.com/file/d/drive123/preview'
  };
  for (const [link, player] of Object.entries(players)) assert.equal(embedURL(link), player);
});

test('other sites keep their own address, even when they look like YouTube', () => {
  const {embedURL} = media();
  for (const link of ['https://evil.test/?v=123', 'https://drive.google.com/drive/folders/abc']) assert.equal(embedURL(link), link);
  assert.equal(embedURL('javascript:alert(1)'), '');
});

test('links in new markup lose unsafe addresses and never expose the page to a new tab', () => {
  const {sanitizeLinks} = media();
  const link = (href, target = '') => ({
    href,
    target,
    attributes: {},
    getAttribute(name) {
      return name === 'href' ? this.href : this.attributes[name] ?? null;
    },
    setAttribute(name, value) {
      this.attributes[name] = value;
    },
    removeAttribute(name) {
      if (name === 'href') this.href = null;
      delete this.attributes[name];
    }
  });
  const unsafe = link('javascript:alert(1)');
  const external = link('https://example.org/file.pdf', '_blank');
  sanitizeLinks({querySelectorAll: () => [unsafe, external]});
  assert.equal(unsafe.href, null);
  assert.equal(unsafe.attributes['aria-disabled'], 'true');
  assert.equal(external.href, 'https://example.org/file.pdf');
  assert.equal(external.rel, 'noopener noreferrer');
});

test('text from the data can never become markup', () => {
  const {window, load} = portal();
  load('js/shared/ui.js');
  const {escapeHtml} = window.PortalUI;
  assert.equal(escapeHtml('<script>"&\''), '&lt;script&gt;&quot;&amp;&#39;');
  assert.equal(escapeHtml(0), '0');
  assert.equal(escapeHtml(null), '');
  assert.equal(escapeHtml(undefined), '');
});
