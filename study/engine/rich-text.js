/* Arabic prose that mixes English terms, formulas and **bold** text, kept readable in both directions. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;

  // English words and formulas inside a sentence: 2D, 8-Way, P(x, y), T · R · S ...
  const LATIN = /(?:\([A-Za-z0-9_±+\-.,\s/*^²³·=<>≤≥]+\)|(?:[0-9]+(?:-)?[A-Za-z]|[A-Za-z])[A-Za-z0-9_²³]*(?:[\s\-/&+*=<>≤≥·^²³():,.]+[A-Za-z0-9_²³()]+)*)/g;
  const FORMULA = /[=+^²³≤≥<>·/√Δ±]|_[0-9a-zA-Z]|\([^)]*,[^)]*\)/;

  const count = (text, character) => text.split(character).length - 1;

  // Closing punctuation and an unmatched bracket belong to the Arabic sentence, not to the term.
  function splitTerm(token) {
    let term = token;
    let rest = '';
    while (term.length > 1 && /[.,;:!?]$/.test(term)) {
      rest = term.slice(-1) + rest;
      term = term.slice(0, -1);
    }
    if (term.endsWith(')') && count(term, ')') > count(term, '(')) {
      rest = `)${rest}`;
      term = term.slice(0, -1);
    }
    return {term, rest};
  }

  /* term, formula and bold give the markup of the page that asks.
   * `code` spans use the same two styles; isCodeFormula chooses between them. */
  function createFormatter({term, formula, bold, isCodeFormula = value => FORMULA.test(value)}) {
    function isolateTerms(plain) {
      let html = '';
      let last = 0;
      for (const match of plain.matchAll(LATIN)) {
        const [token] = match;
        // "(1)" is Arabic numbering, not a term.
        if (token.startsWith('(') && !/[A-Za-z]/.test(token)) continue;
        const parts = splitTerm(token);
        const markup = FORMULA.test(parts.term) ? formula : term;
        html += esc(plain.slice(last, match.index)) + markup(esc(parts.term)) + esc(parts.rest);
        last = match.index + token.length;
      }
      return html + esc(plain.slice(last));
    }

    const codeSpan = value => (isCodeFormula(value) ? formula : term)(esc(value));
    const inline = value => value.split(/`([^`]+)`/).map((part, index) => (index % 2 ? codeSpan(part) : isolateTerms(part))).join('');

    return value => String(value ?? '').split(/\*\*([^*]+)\*\*/).map((part, index) => (index % 2 ? bold(inline(part)) : inline(part))).join('');
  }

  // Lesson text is written either as a list of lines or as one string with line breaks.
  function toLines(value) {
    if (Array.isArray(value)) return value.filter(Boolean);
    return String(value ?? '').split(/\n+/).map(line => line.trim()).filter(Boolean);
  }

  const lessonStyle = {
    term: html => `<span class="cg-en-chip" lang="en">${html}</span>`,
    formula: html => `<span class="cg-math-pill" lang="en">${html}</span>`,
    bold: html => `<strong>${html}</strong>`
  };

  window.KernalStudy = {
    ...window.KernalStudy,
    text: {createFormatter, lessonStyle, toLines, pad2: number => String(number).padStart(2, '0')}
  };
})();
