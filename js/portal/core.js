/* What every part of the portal shares: small pieces of markup, what the page shows now, and clicks. */
(function () {
  'use strict';

  const {escapeHtml} = window.PortalUI;

  const one = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];

  /* Markup */

  const drawings = new Map();

  // A Lucide icon, for example icon('book-open'). `npm run build` adds the icons that the site names.
  function icon(name) {
    if (!drawings.has(name)) {
      const parts = window.lucide.icons[name.replace(/(^|-)(\w)/g, (_, dash, letter) => letter.toUpperCase())];
      if (!parts) throw new Error(`No icon named ${name}; run npm run build`);
      const shapes = parts.map(([tag, attributes]) => (
        `<${tag} ${Object.entries(attributes).map(([key, value]) => `${key}="${value}"`).join(' ')}/>`
      ));
      drawings.set(name, `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${shapes.join('')}</svg>`);
    }
    return drawings.get(name);
  }

  function iconButton(action, iconName, label, attributes = '') {
    return `<button class="round" type="button" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}" data-action="${action}" ${attributes}>${icon(iconName)}</button>`;
  }

  // Arabic text with hours such as "10:15 - 11:45", which read from left to right.
  function withHours(text) {
    const parts = String(text).split(/(\d{1,2}:\d{2}\s*[-–]\s*\d{1,2}:\d{2})/g);
    return parts.map((part, index) => (index % 2 ? `<bdi dir="ltr">${escapeHtml(part)}</bdi>` : escapeHtml(part))).join('');
  }

  function fact(iconName, text) {
    return `<span class="meta" title="${escapeHtml(text)}">${icon(iconName)}<span dir="auto">${withHours(text)}</span></span>`;
  }

  function lectureCount(count) {
    if (count === 1) return 'محاضرة واحدة';
    if (count === 2) return 'محاضرتين';
    return `${count} ${count >= 3 && count <= 10 ? 'محاضرات' : 'محاضرة'}`;
  }

  /* Search ignores letter forms, diacritics, Arabic digits and extra spaces. */
  function searchable(text) {
    return String(text ?? '').trim().toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064b-\u065f\u0670ـ]/g, '')
      .replace(/[٠-٩]/g, digit => '٠١٢٣٤٥٦٧٨٩'.indexOf(digit))
      .replace(/\s+/g, ' ');
  }
  const wordsOf = text => searchable(text).split(' ').filter(Boolean);

  /* What the page shows now. The router changes it; the other parts read it. */
  const view = {
    scene: '',            // home, study, schedule or course; empty until the first page is drawn
    course: null,
    tab: 'files',
    search: '',
    category: 'all',
    examKind: 'all',
    allSections: false,   // files of other sections too
    day: '',
    focusedCourse: ''     // the course on the study page
  };

  /* Clicks: each part names the buttons and links that it answers. */
  const clicks = [];
  function onClick(selector, run) {
    clicks.push([selector, run]);
  }

  // A script that few students need, loaded when it is first asked for.
  function loadScript(address) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = address;
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error(`${address} could not be loaded`));
      };
      document.head.append(script);
    });
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  window.KernalPortal = {
    one, all, icon, iconButton, withHours, fact, lectureCount, searchable, wordsOf, view, clicks, onClick, loadScript,
    escape: escapeHtml,
    scrolling: () => (reducedMotion.matches ? 'instant' : 'smooth')
  };
})();
