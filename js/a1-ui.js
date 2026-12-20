/* A1 shell and measured fixed navbar. */
(function () {
  function measure() {
    const nav = document.querySelector('body > header');
    const height = nav ? Math.ceil(nav.getBoundingClientRect().height) : 0;
    document.documentElement.style.setProperty('--portal-nav-height', height + 'px');
  }
  window.PortalIntro = {isActive: () => false, dismiss: () => {}};
  document.addEventListener('DOMContentLoaded', () => {
    measure();
    const header = document.querySelector('body > header');
    if (!header) return;
    const observer = new window.ResizeObserver(measure);
    observer.observe(header);
    window.addEventListener('pagehide', () => { observer.disconnect(); });
    window.addEventListener('pageshow', () => { measure(); observer.observe(header); });
  });
})();
