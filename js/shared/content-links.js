/* Addresses of catalogue items: the study page behind a lecture, and links that point to one item of a course. */
(function () {
  'use strict';

  const relative = url => url.pathname.slice(1) + url.search + url.hash;
  const positive = value => (Number.isSafeInteger(Number(value)) && Number(value) > 0 ? String(Number(value)) : null);

  // The study page of an item, or '' when it has none. Only the database lesson can be opened at a slide or tab from here:
  // the other pages reopen at the place that they saved themselves.
  function studyPage(key, {slide, tab} = {}) {
    const lesson = window.PortalCatalog.get(key)?.module;
    if (!lesson) return '';
    const url = new URL(lesson.url, 'https://portal.local/');
    if (lesson.courseId === 'database-systems') {
      if (tab === 'quiz') url.searchParams.set('view', 'practice');
      else if (positive(slide)) url.searchParams.set('slide', positive(slide));
      if (tab === 'original') url.searchParams.set('tab', 'original');
    }
    return relative(url);
  }

  // What an address such as subject.html?id=<course>&item=<key>&action=<action> asks for:
  // null when it names no item, and {entry: null} when the item is no longer published.
  function readItemLink(address) {
    const parameters = new URL(address, document.baseURI).searchParams;
    const key = parameters.get('item');
    if (key === null) return null;
    const entry = window.PortalCatalog.get(key);
    return {
      entry: entry?.courseId === parameters.get('id') ? entry : null,
      actionId: parameters.get('action'),
      slide: parameters.get('slide'),
      tab: parameters.get('tab')
    };
  }

  window.PortalContentLinks = {studyPage, readItemLink};
})();
