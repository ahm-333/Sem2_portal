/* Safe addresses for outside files, sites and videos. */
(function () {
  'use strict';

  const YOUTUBE_HOSTS = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be', 'www.youtu.be'];

  // The full address, or '' when the value is empty or could run code.
  function safeURL(value) {
    const text = typeof value === 'string' ? value.trim() : '';
    if (!text || text === '#') return '';
    try {
      const url = new URL(text, document.baseURI);
      return ['https:', 'http:', 'file:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  }

  function youtubePlayer(url) {
    const list = url.searchParams.get('list') || '';
    if (/^[\w-]+$/.test(list)) return `https://www.youtube.com/embed/videoseries?list=${list}&autoplay=1`;
    const id = url.hostname.includes('youtu.be')
      ? url.pathname.replace(/^\/|\/$/g, '')
      : url.pathname.match(/^\/shorts\/([\w-]+)\/?$/)?.[1] || url.searchParams.get('v') || '';
    return /^[\w-]+$/.test(id) ? `https://www.youtube.com/embed/${id}?autoplay=1` : '';
  }

  // The provider's own viewer or player, which may be shown inside this site.
  function embedURL(value) {
    const safe = safeURL(value);
    if (!safe) return '';
    const url = new URL(safe);
    const driveFile = url.hostname === 'drive.google.com' && url.pathname.match(/^\/file\/d\/([\w-]+)/);
    if (driveFile) return `https://drive.google.com/file/d/${driveFile[1]}/preview`;
    return (YOUTUBE_HOSTS.includes(url.hostname) && youtubePlayer(url)) || safe;
  }

  // A link without a safe address stops being a link, and a new tab never gets access to this page.
  function sanitizeLinks(root) {
    for (const link of root.querySelectorAll('a[href]')) {
      if (!safeURL(link.getAttribute('href'))) {
        link.removeAttribute('href');
        link.setAttribute('aria-disabled', 'true');
      } else if (link.getAttribute('aria-disabled') === 'true') {
        link.removeAttribute('aria-disabled');
      }
      if (link.target === '_blank') link.rel = 'noopener noreferrer';
    }
  }

  window.PortalMedia = {safeURL, embedURL, sanitizeLinks};
})();
