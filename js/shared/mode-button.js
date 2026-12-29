/* The button that steps through the display modes: light, dark and reading.
 *
 * A page written in HTML holds an empty <button class="mode-button" data-next-mode>; a page that draws itself uses markup().
 */
(function () {
  'use strict';

  // A half-filled circle, a crescent and an open book.
  const MODES = {
    light: {
      name: 'الفاتح',
      next: 'dark',
      barColour: '#edf6f3',
      drawing: '<circle cx="12" cy="12" r="8.65"/><path d="M12 3.35a8.65 8.65 0 0 0 0 17.3Z" fill="currentColor" stroke="none"/>'
    },
    dark: {
      name: 'الليلي',
      next: 'reading',
      barColour: '#18131f',
      drawing: '<path d="M20.55 13.47A8.83 8.83 0 0 1 10.5 3.45 8.79 8.79 0 1 0 20.55 13.47Z" fill="currentColor" fill-opacity=".14"/>'
    },
    reading: {
      name: 'القراءة',
      next: 'light',
      barColour: '#f4f0e5',
      drawing: '<path d="M12 6.7C9.3 4.8 5.4 4.45 2.8 5.6v13.1c2.7-1.2 6.45-.82 9.2 1.02 2.75-1.84 6.5-2.22 9.2-1.02V5.6C18.6 4.45 14.7 4.8 12 6.7Zm0 0v13.02"/><path d="M5.85 9.3c1.12-.3 2.26-.14 3.24.36M5.85 12.15c1.12-.3 2.26-.14 3.24.36" stroke-width="1.45"/>'
    }
  };
  const current = () => MODES[window.PortalTheme.getTheme()];

  function label() {
    const {name, next} = current();
    return `المظهر الحالي: ${name}، اضغط للتبديل إلى ${MODES[next].name}`;
  }

  function drawing() {
    return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round">${current().drawing}</svg>`;
  }

  function markup() {
    return `<button type="button" class="mode-button" data-next-mode aria-label="${label()}" title="${label()}">${drawing()}</button>`;
  }

  function show() {
    for (const button of document.querySelectorAll('[data-next-mode]')) {
      button.title = label();
      button.setAttribute('aria-label', label());
      button.innerHTML = drawing();
    }
    // Phones colour the browser's own bar with it.
    const bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.content = current().barColour;
  }

  document.addEventListener('click', event => {
    if (event.target.closest('[data-next-mode]')) window.PortalTheme.setTheme(current().next);
  });
  window.addEventListener('portal:theme-changed', show);
  document.addEventListener('DOMContentLoaded', show);

  window.PortalModeButton = {markup};
})();
