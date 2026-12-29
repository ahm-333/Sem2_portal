/* Small rendering helpers shared by every page. */
(function () {
  'use strict';

  const ENTITIES = {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'};
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ENTITIES[character]);

  // Call it after adding markup: draws its icons once and checks its links.
  function icons(root = document) {
    if (!root) return;
    window.PortalMedia?.sanitizeLinks(root);
    if (!window.lucide || !root.querySelector('[data-lucide]')) return;
    window.lucide.createIcons({root});
    root.querySelectorAll('svg[data-lucide]').forEach(icon => icon.removeAttribute('data-lucide'));
  }

  window.PortalUI = {icons, escapeHtml};
  document.addEventListener('DOMContentLoaded', () => icons());
})();
