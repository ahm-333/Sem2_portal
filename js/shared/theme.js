/* The three display modes: light, dark and reading. Runs in <head>, before the page is painted. */
(function () {
  'use strict';

  const KEY = 'sem2_portal_theme';
  const THEMES = ['light', 'dark', 'reading'];
  const root = document.documentElement;

  function getTheme() {
    const saved = window.PortalStorage.getItem(KEY);
    return THEMES.includes(saved) ? saved : 'light';
  }

  function show() {
    const theme = getTheme();
    const isChanged = root.dataset.theme !== theme;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
    if (isChanged) window.dispatchEvent(new CustomEvent('portal:theme-changed'));
  }

  function setTheme(theme) {
    window.PortalStorage.setItem(KEY, theme);
    show();
  }

  show();
  // The mode may have changed in another tab, or before returning with the back button.
  window.addEventListener('storage', ({key}) => {
    if (key === null || key === KEY) show();
  });
  window.addEventListener('pageshow', show);

  window.PortalTheme = {getTheme, setTheme};
})();
