/* Data Structures exam text: C++ code windows, sub-questions, traces and worked answers.
 *
 * Questions and answers are plain text with ``` code fences. Code is also recognised line by line,
 * because many exam questions quote it without a fence.
 */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;

  const KEYWORDS = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue', 'return', 'class', 'struct',
    'public', 'private', 'protected', 'template', 'typename', 'new', 'delete', 'nullptr', 'NULL', 'true', 'false',
    'const', 'static', 'using', 'namespace', 'std', 'cout', 'cin', 'endl', 'sizeof', 'this', 'virtual', 'override'
  ]);
  const TYPES = new Set([
    'int', 'void', 'bool', 'char', 'double', 'float', 'long', 'short', 'unsigned', 'string', 'size_t', 'T', 'T1', 'T2',
    'Node', 'Stack', 'Queue', 'LinkedQueue', 'PriorityQueue', 'AdvancedNode', 'Box', 'Pair', 'vector', 'priority_queue',
    'queue', 'stack'
  ]);
  const TOKEN = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b[0-9]+(?:\.[0-9]+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b/g;
  const CODE_START = /^(#include|using\s+namespace|template\s*<|class\s+\w+|struct\s+\w+|public:|private:|protected:|void\s+\w+|int\s+\w+|bool\s+\w+|double\s+\w+|char\s+\w+|string\s+\w+|Node\s*\*|if\s*\(|else\b|for\s*\(|while\s*\(|return\b|cout\s*<<|cin\s*>>|delete\b|\/\/)/;
  const PROSE_START = /^(Note|Answer|Result|Step|Pass|Before|After|Part|Question)\b/i;
  const SUB_QUESTION = /^(?:\(([a-e]|[1-9]|i{1,3}|iv)\)|([a-e])\)|([a-e])\.|([1-9])\.)\s+(.+)$/i;
  const HEADING = /^(?:\([a-e]\)|[a-e]\)|Part\s+\d+|Algorithm|Comparison|Step\s+\d+:|Question)/i;

  const span = (name, value) => `<span class="${name}">${esc(value)}</span>`;

  // Where a // comment starts, ignoring the ones inside text literals.
  function commentStart(line) {
    let quote = '';
    for (let index = 0; index < line.length; index++) {
      const character = line[index];
      if (quote) {
        if (character === '\\') index++;
        else if (character === quote) quote = '';
      } else if (character === '"' || character === "'") quote = character;
      else if (character === '/' && line[index + 1] === '/') return index;
    }
    return line.length;
  }

  function highlight(line) {
    if (!line.trim()) return '&nbsp;';
    if (/^\s*#\s*[a-zA-Z]+/.test(line)) return span('tok-kw', line);
    const end = commentStart(line);
    const code = line.slice(0, end);
    let html = '';
    let last = 0;
    for (const match of code.matchAll(TOKEN)) {
      const [token] = match;
      const after = match.index + token.length;
      const name = /^["']/.test(token) ? 'tok-str'
        : /^[0-9]/.test(token) ? 'tok-num'
          : KEYWORDS.has(token) ? 'tok-kw'
            : TYPES.has(token) ? 'tok-type'
              : code[after] === '(' ? 'tok-fn' : '';
      html += esc(code.slice(last, match.index)) + (name ? span(name, token) : esc(token));
      last = after;
    }
    html += esc(code.slice(last));
    return end < line.length ? html + span('tok-cm', line.slice(end)) : html;
  }

  function codeWindowHtml(code, label) {
    const clean = code.replace(/^\n+|\n+$/g, '');
    if (!clean) return '';
    const lines = clean.split('\n').map((line, index) =>
      `<span class="ds-qz-code-line"><span class="ds-qz-code-ln">${index + 1}</span><span class="ds-qz-code-src">${highlight(line)}</span></span>`);
    return `<div class="ds-qz-code-window" dir="ltr"><div class="ds-qz-code-bar"><span class="ds-qz-code-bar-left"><span class="ds-qz-code-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>${esc(label)}</span></span><button type="button" class="ds-qz-copy-btn" data-copy-code dir="rtl"><i data-lucide="copy" aria-hidden="true"></i><span>نسخ الكود</span></button></div><pre class="ds-qz-code-pre"><code>${lines.join('')}</code></pre></div>`;
  }

  // The text of a code window, without its line numbers.
  const windowCode = button => [...button.closest('.ds-qz-code-window').querySelectorAll('.ds-qz-code-src')]
    .map(line => line.textContent.replace(/^\u00a0$/, ''))
    .join('\n');

  // **bold**, *italic*, `code`, ____ blanks and (5 Marks) badges.
  function inlineHtml(value) {
    const plain = part => esc(part)
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(/(?:\.{4,}|_{4,})/g, '<span class="ds-qz-blank" aria-label="blank">______</span>')
      .replace(/\((\d+(?:\.\d+)?\s*Marks?)\)/gi, '<span class="ds-qz-mark-badge">$1</span>');
    const withCode = part => part.split(/`([^`]+)`/)
      .map((piece, index) => (index % 2 ? `<code class="ds-qz-inline-code">${esc(piece)}</code>` : plain(piece)))
      .join('');
    return String(value ?? '').split(/\*\*([^*]+)\*\*/)
      .map((part, index) => (index % 2 ? `<strong>${withCode(part)}</strong>` : withCode(part)))
      .join('');
  }

  function looksLikeCode(line) {
    return CODE_START.test(line) || /^[{}]+;?$/.test(line) ||
      (/[{};]$/.test(line) && !PROSE_START.test(line) && !/^\([a-z0-9]+\)/i.test(line));
  }

  // Text between ``` fences alternates with the text around them.
  const splitFences = value => value.replace(/\r/g, '').split(/```(?:cpp|c\+\+|c|text)?\s*\n?([\s\S]*?)```/gi)
    .map((body, index) => ({isCode: index % 2 === 1, body}))
    .filter(part => part.body);

  // Collects neighbouring lines of one kind and closes the group when another kind starts.
  function createGroups(renderers) {
    const html = [];
    let kind = null;
    let lines = [];
    function close() {
      if (lines.length) html.push(renderers[kind](lines));
      kind = null;
      lines = [];
    }
    return {
      html,
      close,
      isOpen: name => kind === name,
      add(name, line) {
        if (kind !== name) close();
        kind = name;
        lines.push(line);
      }
    };
  }

  function promptHtml(question) {
    const givenCode = lines => codeWindowHtml(lines.join('\n'), 'C++ · Given Code');
    const groups = createGroups({
      code: givenCode,
      parts: parts => `
        <ul class="ds-qz-subq-list">
          ${parts.map(({key, text}) => `
            <li class="ds-qz-subq-item">
              <span class="ds-qz-subq-key">${esc(key)}</span>
              <span class="ds-qz-subq-text">${inlineHtml(text)}</span>
            </li>
          `).join('')}
        </ul>
      `
    });

    function addLine(raw) {
      const line = raw.trim();
      if (!line) {
        if (groups.isOpen('code')) groups.add('code', '');
        return;
      }
      const continuesCode = groups.isOpen('code') && (/^\s{2,}/.test(raw) || /->|<<|>>|==|!=|<=|>=/.test(line)) &&
        !/^\(?[a-e]\)|^[a-e]\.\s|^\d+\.\s/.test(line);
      if (looksLikeCode(line) || continuesCode) {
        groups.add('code', raw);
        return;
      }
      const part = line.match(SUB_QUESTION);
      const bullet = line.match(/^[-•]\s+(.+)$/);
      if (part) groups.add('parts', {key: (part[1] || part[2] || part[3] || part[4]).toUpperCase(), text: part[5]});
      else if (bullet && groups.isOpen('parts')) groups.add('parts', {key: '•', text: bullet[1]});
      else {
        groups.close();
        groups.html.push(`<p class="ds-qz-prompt-lead">${inlineHtml(line)}</p>`);
      }
    }

    for (const {isCode, body} of splitFences(question.q.trim())) {
      if (isCode) groups.html.push(givenCode([body]));
      else body.split('\n').forEach(addLine);
      groups.close();
    }
    return `<div class="ds-qz-prompt-wrap" lang="en" dir="ltr">${groups.html.join('')}</div>`;
  }

  function noteHtml(raw) {
    const line = raw.trim();
    const bare = line.replace(/^\*\*|\*\*$/g, '').trim();
    const isHeading = bare.endsWith(':') && (HEADING.test(bare) || /^\*\*[^*]+:\*\*$/.test(line));
    return isHeading
      ? `<div class="ds-qz-model-heading">${inlineHtml(bare)}</div>`
      : `<div class="ds-qz-model-point">${inlineHtml(line.replace(/^[-•]\s+/, ''))}</div>`;
  }

  // The answer's own table is shown separately, so its text copy is dropped here.
  function answerLines(body, hasTable) {
    return body.split('\n').filter(line => !/^\s*```/.test(line) && !/^\s*-{3,}\s*$/.test(line) && !(hasTable &&
      (/^\s*\|.*\|\s*$/.test(line) || /^\s*\*{0,2}Step-by-Step Execution Table:?\*{0,2}\s*$/i.test(line))));
  }

  function solutionHtml(question) {
    const answer = [question.modelAnswerEn || []].flat().join('\n');
    const solution = lines => codeWindowHtml(lines.join('\n'), 'C++ · Model Solution');
    const isCallTree = line => /[├└│┌┐─]|^(\s{2,})(fact|fib|sum)\(/.test(line);
    const groups = createGroups({
      code: solution,
      trace: lines => `<pre class="ds-qz-trace-box">${esc(lines.join('\n'))}</pre>`,
      notes: lines => `<div class="ds-qz-model-notes">${lines.map(noteHtml).join('')}</div>`
    });

    function addLine(raw) {
      const line = raw.trim();
      if (!line) {
        if (groups.isOpen('code')) groups.add('code', '');
        else if (groups.isOpen('trace')) groups.add('trace', '');
      } else if (isCallTree(raw) || (groups.isOpen('trace') && /^(fact|fib|sum)\(/.test(line))) groups.add('trace', raw);
      else if (looksLikeCode(line) || (groups.isOpen('code') && /^\s{2,}/.test(raw))) groups.add('code', raw);
      else groups.add('notes', raw);
    }

    for (const {isCode, body} of splitFences(answer)) {
      if (isCode) {
        groups.html.push(solution([body]));
        continue;
      }
      const lines = answerLines(body, Boolean(question.modelAnswerTable));
      const written = lines.filter(line => line.trim());
      const codeShare = written.filter(line => looksLikeCode(line.trim())).length / written.length;
      // An unfenced program reads as one window, even when a few of its lines look like prose.
      if (written.length >= 3 && codeShare >= 0.45 && !written.some(isCallTree)) groups.html.push(solution(lines));
      else lines.forEach(addLine);
      groups.close();
    }
    return groups.html.join('');
  }

  window.KernalStudy = {...window.KernalStudy, examText: {promptHtml, solutionHtml, optionHtml: inlineHtml, windowCode}};
})();
