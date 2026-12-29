/* Tools shared by the study pages: icons, font size, printing, copying and data loading. */
(function () {
  'use strict';

  const storage = window.PortalStorage;
  const byId = id => document.getElementById(id);

  function readJson(key, fallback) {
    try {
      return JSON.parse(storage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }

  const writeJson = (key, value) => storage.setItem(key, JSON.stringify(value));

  // The stylesheet decides what grows with the reading size (see "Reading size" in lesson.css).
  function initFontSize({key, min = 0.85, max = 1.3, step = 0.08}) {
    let scale = Number(storage.getItem(key)) || 1;
    function set(value) {
      scale = Math.max(min, Math.min(max, Number(value.toFixed(2))));
      document.documentElement.style.setProperty('--cg-font-scale', String(scale));
      storage.setItem(key, scale);
    }
    set(scale);
    byId('cg-font-dec').addEventListener('click', () => set(scale - step));
    byId('cg-font-inc').addEventListener('click', () => set(scale + step));
  }

  // The top bar cuts a long title short, so the whole of it is also in the tooltip.
  function showTitle(title, documentTitle) {
    const heading = document.querySelector('.cg-topbar-title');
    heading.textContent = title;
    heading.title = title;
    document.title = documentTitle;
  }

  /* A menu that looks like one of the page's buttons: the browser's own list lies over it, unseen.
   * options: [{value, text, isSelected}] */
  function menuHtml({name, icon, label, options, className = ''}) {
    const {escapeHtml} = window.PortalUI;
    const selected = options.find(option => option.isSelected) || options[0];
    return `
      <label class="paper-choice ${className}">
        <i data-lucide="${icon}" class="paper-icon" aria-hidden="true"></i>
        <span class="paper-current">${escapeHtml(selected.text)}</span>
        <i data-lucide="chevron-down" class="paper-icon" aria-hidden="true"></i>
        <select class="paper-selector" data-menu="${name}" title="${label}" aria-label="${label}">
          ${options.map(option => `<option value="${escapeHtml(option.value)}" ${option === selected ? 'selected' : ''}>${escapeHtml(option.text)}</option>`).join('')}
        </select>
      </label>
    `;
  }

  // theme.js owns the theme and its buttons; a page only needs to know that it changed.
  function onThemeChange(callback) {
    new MutationObserver(callback).observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
  }

  function initPrintMenu(onPick) {
    const wrap = document.querySelector('.cg-print-wrap');
    const toggle = wrap.querySelector('.cg-print-btn');
    const menu = wrap.querySelector('.cg-print-menu');
    function setOpen(isOpen) {
      menu.hidden = !isOpen;
      toggle.setAttribute('aria-expanded', String(isOpen));
    }
    toggle.addEventListener('click', () => setOpen(menu.hidden));
    menu.addEventListener('click', event => {
      const option = event.target.closest('[data-print]');
      if (!option) return;
      setOpen(false);
      onPick(option.dataset.print);
    });
    document.addEventListener('click', event => {
      if (!event.target.closest('.cg-print-wrap')) setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || menu.hidden) return;
      setOpen(false);
      toggle.focus();
    });
  }

  // Leaves the browser time to lay out what was just prepared, then puts the page back.
  function printPage(restore, delay = 140) {
    if (restore) window.addEventListener('afterprint', restore, {once: true});
    window.setTimeout(() => window.print(), delay);
  }

  // The button's label confirms the copy for a moment.
  async function copyText(text, button) {
    const label = button.querySelector('span');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    const original = button.dataset.copyLabel || label.textContent;
    button.dataset.copyLabel = original;
    label.textContent = 'تم النسخ ✓';
    button.classList.add('is-copied');
    window.setTimeout(() => {
      label.textContent = original;
      button.classList.remove('is-copied');
    }, 1600);
  }

  // Runs each file once, in order. A file that cannot be loaded is reported by the page that needs its data.
  const loaded = new Set();
  async function loadScripts(paths) {
    for (const path of paths) {
      if (loaded.has(path)) continue;
      loaded.add(path);
      await new Promise(resolve => {
        const script = document.createElement('script');
        script.src = path;
        script.onload = resolve;
        script.onerror = resolve;
        document.body.append(script);
      });
    }
  }

  window.KernalStudy = {
    ...window.KernalStudy,
    page: {
      storage, readJson, writeJson, icons: window.PortalUI.icons, initFontSize, showTitle, menuHtml,
      onThemeChange, initPrintMenu, printPage, copyText, loadScripts
    }
  };
})();
