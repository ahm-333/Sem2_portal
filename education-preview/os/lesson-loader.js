/* Lists the units of the course, then loads the unit named in the address and the script that shows it.
 * Without a unit in the address, the course opens at the unit that was read last. */
(function () {
  'use strict';

  const {units} = window.OSCourseCatalog;
  const address = new URL(window.location.href);

  function lastUnit() {
    const lastRead = ({id}) => window.PortalStudyState
      .getStandaloneBridge(JSON.stringify(['operating-system', 'theory-resource', id]))?.updatedAt || '';
    return units.reduce((last, unit) => (lastRead(unit) > lastRead(last) ? unit : last));
  }
  if (!address.searchParams.has('unit') && lastUnit() !== units[0]) {
    address.searchParams.set('unit', lastUnit().id);
    window.location.replace(address);
    return;
  }

  const requested = address.searchParams.get('unit') || units[0].id;
  const selected = units.find(unit => unit.id === requested);

  function showFailure() {
    const message = document.createElement('p');
    message.id = 'lesson-load-error';
    message.className = 'notice';
    message.setAttribute('role', 'alert');
    message.textContent = 'الدرس ده مش متاح دلوقتي. ';
    const link = document.createElement('a');
    link.href = '?unit=os-01';
    link.textContent = 'ارجع للدرس الأول';
    message.append(link);
    document.getElementById('lesson-content').replaceChildren(message);
  }

  function unitEntry(unit) {
    const link = document.createElement(unit.reviewed ? 'a' : 'span');
    if (unit.reviewed) link.href = `?unit=${unit.id}`;
    else link.setAttribute('aria-disabled', 'true');
    link.textContent = `${unit.id.toUpperCase()} · ${unit.title}${unit.reviewed ? '' : ' · قيد المراجعة'}`;
    link.lang = 'en';
    if (unit.id === requested) link.setAttribute('aria-current', 'page');
    const entry = document.createElement('li');
    entry.append(link);
    return entry;
  }

  function chapterSection(chapter) {
    const heading = document.createElement('h3');
    heading.textContent = `Chapter ${chapter}`;
    heading.lang = 'en';
    const list = document.createElement('ol');
    list.append(...units.filter(unit => unit.chapter === chapter).map(unitEntry));
    const section = document.createElement('section');
    section.append(heading, list);
    return section;
  }

  function loadScript(source, onLoad) {
    const script = document.createElement('script');
    script.src = source;
    script.onload = onLoad;
    script.onerror = showFailure;
    document.head.append(script);
  }

  const chapters = [...new Set(units.map(unit => unit.chapter))];
  document.getElementById('course-index').append(...chapters.map(chapterSection));
  if (!selected) {
    showFailure();
    return;
  }
  window.OSSelectedUnit = selected;
  loadScript(selected.file, () => {
    if (window.OSPilotLesson?.id === selected.id) loadScript('lesson.js', null);
    else showFailure();
  });
})();
