const names = list => Object.fromEntries(list.map(name => [name, 'readonly']));

const browser = names([
  'window', 'document', 'navigator', 'location', 'history', 'localStorage', 'sessionStorage', 'Storage', 'console',
  'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'requestAnimationFrame', 'cancelAnimationFrame', 'performance',
  'URL', 'URLSearchParams', 'fetch', 'AbortController', 'TextDecoder', 'TextEncoder', 'Blob', 'FileReader', 'FormData', 'Image',
  'Element', 'HTMLElement', 'HTMLDialogElement', 'Node', 'Event', 'CustomEvent', 'DOMException',
  'MutationObserver', 'IntersectionObserver', 'ResizeObserver', 'getComputedStyle', 'matchMedia', 'innerWidth',
  'alert', 'prompt', 'confirm'
]);
// Browser scripts that the unit tests also load end with "if (typeof module ...) module.exports = ...".
const shared = names(['module', 'require']);
const node = names([
  'require', 'module', 'exports', 'process', '__dirname', '__filename', 'Buffer', 'global', 'console', 'URL', 'URLSearchParams',
  'fetch', 'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval', 'setImmediate', 'performance', 'AbortController'
]);

const rules = {
  'no-undef': 'error',
  'no-unreachable': 'error',
  'no-dupe-keys': 'error',
  'no-dupe-args': 'error',
  'valid-typeof': 'error',
  'no-var': 'error',
  'prefer-const': 'error',
  eqeqeq: ['error', 'always', {null: 'ignore'}],
  'no-unused-vars': ['error', {args: 'none', caughtErrors: 'none'}]
};

module.exports = [
  {ignores: ['node_modules/**', 'dist/**', 'coverage/**', 'test-results/**', '.agents/**', '.worktrees/**', 'automation/**', 'js/vendor/**', 'js/data/generated/**']},
  {
    files: ['js/**/*.js', 'study/**/*.js', 'education-preview/**/*.js'],
    languageOptions: {ecmaVersion: 2022, sourceType: 'script', globals: {...browser, ...shared}},
    rules
  },
  {
    // The lessons' text and questions stay exactly as they were written.
    files: ['study/*/data/**'],
    rules: {'no-var': 'off'}
  },
  {
    files: ['tools/**/*.js', '**/*.cjs'],
    languageOptions: {ecmaVersion: 2022, sourceType: 'commonjs', globals: node},
    rules
  },
  {
    // Functions given to page.evaluate() run inside the browser.
    files: ['tests/**/*.cjs'],
    languageOptions: {globals: browser}
  }
];
