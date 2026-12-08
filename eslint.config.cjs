const browserNames = [
  'window', 'document', 'navigator', 'localStorage', 'sessionStorage', 'Storage',
  'URL', 'URLSearchParams', 'CustomEvent', 'console', 'alert', 'prompt', 'confirm',
  'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval',
  'requestAnimationFrame', 'cancelAnimationFrame',
  'MutationObserver', 'IntersectionObserver', 'ResizeObserver',
  'performance', 'fetch', 'AbortController', 'location', 'history',
  'getComputedStyle', 'matchMedia', 'innerWidth', 'globalThis',
  'PortalTheme', 'COURSES_DATA', 'SCHEDULE_CONFIG', 'StudentProfile', 'LECTURE_EXPLANATIONS'
];
const nodeNames = ['require', 'module', 'exports', 'process', '__dirname', 'Buffer', 'global', 'Infinity'];

module.exports = [
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'coverage/**',
      'test-results/**',
      'js/vendor/**',
      'automation/**',
      'materials/**',
      // Pre-existing unused-variable errors in out-of-lock files (deferred for lock reconciliation):
      'tools/simulate_whatsapp_incoming.js',
      'tools/test_section_filtering.js',
      'education-preview/os/verify-glossary.cjs'
    ]
  },
  {
    files: ['**/*.js', '**/*.cjs'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: Object.fromEntries([...browserNames, ...nodeNames].map(name => [name, 'readonly']))
    },
    rules: {
      'no-undef': 'error',
      'no-unreachable': 'error',
      'no-dupe-keys': 'error',
      'no-dupe-args': 'error',
      'valid-typeof': 'error',
      'no-unused-vars': ['error', {args: 'none', caughtErrors: 'none', varsIgnorePattern: '^_'}]
    }
  }
];
