/* Dialogs about one entry: its details, and the first pages of its file. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, courses, content, dialog, view} = portal;
  const {KINDS} = content;

  /* Details */

  let detailed = null;

  function factsOf({kind, item}) {
    const facts = {
      lecture: [item.date, item.fileType?.toUpperCase(), item.pages && `${item.pages} صفحة`, item.size],
      section: [item.ta, item.fileType?.toUpperCase(), item.pages && `${item.pages} صفحة`, item.size],
      video: [item.typeArabic, item.author, item.badge],
      summary: [item.type, item.format, item.year, item.size],
      practical: [item.type, item.format, item.year, item.size],
      assignment: [item.ta, item.deadline]
    }[kind] || [item.code, item.tag];
    return [...new Set(facts.filter(Boolean))].map(fact => `<bdi>${escape(fact)}</bdi>`).join('<i aria-hidden="true"></i>');
  }

  function markButton(entry) {
    if (!portal.progress.canMark(entry)) return '';
    const isDone = portal.progress.isDone(entry);
    const label = isDone ? 'إلغاء الاكتمال' : 'علّم كمكتمل';
    return `<button type="button" class="btn quiet mark-done ${isDone ? 'done' : ''}" data-complete
      title="${label}" aria-label="${escape(`${label} — ${entry.item.title}`)}" aria-pressed="${isDone}">
      ${icon(isDone ? 'circle-check-big' : 'circle-check')}<span>${isDone ? 'مكتمل' : 'علّم كمكتمل'}</span>
    </button>`;
  }

  function showDetails(entry) {
    detailed = entry;
    const {kind, key, item, links} = entry;
    const {link} = portal.entries;
    const {name, icon: iconName, action} = KINDS[kind];
    const caption = content.captionOf(entry);
    const other = address => address && address !== links.open;
    dialog.open('resource', kind === 'lecture' ? 'تفاصيل المحاضرة' : 'تفاصيل المصدر', `
      <div class="resource-detail tinted" style="${courses.colours(view.course)}" data-content-key="${escape(key)}">
        <div class="eyebrow">${icon(iconName)}${name}<bdi>${view.course.code}</bdi></div>
        <h3><bdi>${escape(item.title)}</bdi></h3>
        ${caption ? `<p><bdi>${escape(caption)}</bdi></p>` : ''}
        <div class="row-info">${factsOf(entry)}</div>
        ${item.notes && item.notes !== caption ? `<p class="fineprint"><bdi>${escape(item.notes)}</bdi></p>` : ''}
        <div class="detail-actions">
          ${link(entry, 'open', action, 'arrow-up-left', 'btn primary')}
          ${other(links.lesson) ? link(entry, 'lesson', 'الشرح التفاعلي', 'book-open-text', 'btn soft') : ''}
          ${other(links.drive) ? link(entry, 'drive', 'افتح على درايف', 'external-link', 'btn quiet') : ''}
          ${link(entry, 'download', 'تحميل', 'download', 'btn quiet')}
          ${link(entry, 'slides', 'السلايدات', 'files', 'btn soft')}
          ${content.shows(view.course, 'interactive') && portal.lessonReader.has(entry) ? `<button type="button" class="btn soft" data-inner-reader>${icon('book-open')}القارئ الداخلي</button>` : ''}
          ${markButton(entry)}
        </div>
      </div>`);
  }
  portal.onClick('[data-details]', button => showDetails(portal.entries.entryOf(button)));
  portal.onClick('[data-inner-reader]', () => {
    dialog.close();
    portal.lessonReader.open(detailed);
  });
  portal.onClick('.resource-detail [data-complete]', () => {
    portal.entries.toggleMark(detailed);
    showDetails(detailed);
  });

  /* First pages: the pictures in materials/previews */

  function previewOf({kind, item, links}) {
    const file = item.localFile;
    const preview = kind === 'lecture' && window.FILE_PREVIEWS[file];
    // The pictures belong to the file that the entry opens; a replaced file waits for its own.
    if (!preview || window.PortalMedia.safeURL(file) !== links.open) return null;
    const folder = `materials/previews/${file.replace(/^.*\/|\.\w+$/g, '')}`;
    return {
      cover: `${folder}/cover.webp`,
      pages: preview.pages,
      pictures: Array.from({length: preview.pictures}, (_, index) => `${folder}/page-${index + 1}.webp`)
    };
  }

  let previewed = null;
  let pageIndex = 0;

  function showPages(entry) {
    previewed = entry;
    pageIndex = 0;
    const {pictures, pages} = previewOf(entry);
    const paging = `<div class="lightbox-paging">
      <button type="button" data-turn-page="-1" aria-label="الصفحة السابقة">${icon('chevron-right')}</button>
      <span>صفحة 1 من ${pages}</span>
      <button type="button" data-turn-page="1" aria-label="الصفحة التالية">${icon('chevron-left')}</button>
    </div>`;
    const wholeFile = entry.item.fileType === 'pptx' && entry.links.drive ? 'drive' : 'open';
    dialog.open('photo', pictures.length > 1 ? `معاينة أول ${pictures.length} صفحات` : 'معاينة الغلاف', `
      <div class="slide-overlay tinted" style="${courses.colours(view.course)}" data-content-key="${escape(entry.key)}">
        <div class="lightbox-photo"><img alt=""></div>
        <div class="lightbox-tools">${pictures.length > 1 ? paging : ''}${portal.entries.link(entry, wholeFile, 'الملف كامل', 'arrow-up-left', 'btn primary')}</div>
      </div>`);
    showPage();
  }

  function showPage() {
    const {pictures, pages} = previewOf(previewed);
    const photo = one('.lightbox-photo img');
    photo.src = pictures[pageIndex];
    photo.alt = `${previewed.item.title}، صفحة ${pageIndex + 1}`;
    const counter = one('.lightbox-paging span');
    if (counter) counter.textContent = `صفحة ${pageIndex + 1} من ${pages}`;
    for (const button of all('[data-turn-page]')) button.disabled = !pictures[pageIndex + Number(button.dataset.turnPage)];
  }

  function turnPage(distance) {
    if (!previewOf(previewed).pictures[pageIndex + distance]) return;
    pageIndex += distance;
    showPage();
  }
  portal.onClick('[data-turn-page]', ({dataset}) => turnPage(Number(dataset.turnPage)));
  dialog.element.addEventListener('keydown', event => {
    if (!dialog.isOpen('photo') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    turnPage(event.key === 'ArrowLeft' ? 1 : -1);
  });

  portal.previews = {of: previewOf, show: showPages};
})();
