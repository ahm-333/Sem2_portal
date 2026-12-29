/* C++ syntax colours for one line of code; each page adds the type names its lectures use. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const LITERALS = ['NULL', 'nullptr', 'true', 'false'];
  const TYPES = ['void', 'int', 'double', 'float', 'char', 'bool', 'string', 'struct', 'class', 'template', 'typename', 'Node', 'LinkedList'];
  const STREAMS = ['cout', 'cin', 'endl'];
  const KEYWORDS = [
    'public', 'private', 'protected', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'break', 'continue',
    'new', 'delete', 'const', 'static', 'using', 'namespace'
  ];

  function createHighlighter({types = [], streams = [], keywords = []} = {}) {
    const groups = [
      ['tok-ty', [...TYPES, ...types]],
      ['tok-lit', LITERALS],
      ['tok-io', [...STREAMS, ...streams]],
      ['tok-kw', [...KEYWORDS, ...keywords]]
    ];
    const classOf = new Map(groups.flatMap(([name, words]) => words.map(word => [word, name])));
    const words = [...classOf.keys()].join('|');
    const token = new RegExp(`(//.*$|#[^\\n]*|"(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\\b(?:${words})\\b|\\b\\d+(?:\\.\\d+)?\\b)`, 'g');

    function tokenClass(value) {
      if (value.startsWith('//')) return 'tok-cm';
      if (value.startsWith('#')) return 'tok-pp';
      if (/^["']/.test(value)) return 'tok-str';
      return /^\d/.test(value) ? 'tok-num' : classOf.get(value);
    }

    return line => {
      let html = '';
      let last = 0;
      for (const match of line.matchAll(token)) {
        html += `${esc(line.slice(last, match.index))}<span class="${tokenClass(match[0])}">${esc(match[0])}</span>`;
        last = match.index + match[0].length;
      }
      return html + esc(line.slice(last)) || '&nbsp;';
    };
  }

  window.KernalStudy = {...window.KernalStudy, createHighlighter};
})();
