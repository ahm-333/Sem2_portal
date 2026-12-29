/* Starts the portal once all its parts are loaded. */
(function () {
  'use strict';

  const portal = window.KernalPortal;

  // A click runs what the part of the page has named for it, and a link then leads to its page.
  document.addEventListener('click', event => {
    const element = event.target.closest('button, a');
    if (!element) return;
    for (const [selector, run] of portal.clicks) {
      if (element.matches(selector)) run(element, event);
    }
    if (element.matches('a')) portal.router.follow(event, element);
  });

  // The next class changes while the page is open.
  window.setInterval(() => {
    if (!document.hidden && !portal.dialog.isOpen()) portal.router.page().refreshClock?.();
  }, 60_000);

  portal.router.start();
})();
