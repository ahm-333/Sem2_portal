/* One shared request, cached on success and retryable after a failure. */
(function () {
  let request;
  // The portal's pages are at the site's root, the lesson page two folders below it.
  const siteRoot = /\/study\/\w+\/[^/]*$/.test(window.location.pathname) ? '../../' : '';
  const dataUrl = new URL(`${siteRoot}js/data/lecture-explanations-data.js`, document.baseURI);
  function load() {
    if (window.LECTURE_EXPLANATIONS) return Promise.resolve(window.LECTURE_EXPLANATIONS);
    if (request) return request;
    request = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const url = new URL(dataUrl);
      url.searchParams.set('v', window.STUDY_DATA_VERSION || '1');
      script.src = url.href;
      function finish(error) {
        clearTimeout(timeout);
        script.onload = null;
        script.onerror = null;
        if (error) { script.remove(); request = undefined; reject(error); }
        else resolve(window.LECTURE_EXPLANATIONS);
      }
      const timeout = setTimeout(() => finish(new Error('Study data timeout')), 10000);
      script.onload = () => finish(window.LECTURE_EXPLANATIONS ? null : new Error('Invalid study data'));
      script.onerror = () => finish(new Error('Study data could not be loaded'));
      document.head.append(script);
    });
    return request;
  }
  window.PortalStudyLoader = {load};
})();
