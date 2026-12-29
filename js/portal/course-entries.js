/* The cards of a course tab. A card shows what an entry is and one button; the rest opens under it. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, courses, content, view} = portal;
  const {KINDS} = content;

  // The entries of the open tab; the number of a card is its place in this list.
  const shown = () => content.listsOf(view.course, {allSections: view.allSections})[view.tab];
  const entryOf = element => shown()[Number(element.closest('[data-entry]').dataset.entry)];

  /* Texts. The files name themselves "Lecture 3: ...", which the line above the title already says. */

  function titleOf({kind, item: {title}}) {
    if (kind === 'lecture') return title.replace(/^Lecture\s+\d+[BCD]?(?:\s*\([^:]*\))?\s*:\s*/i, '');
    return title.replace(/^(?:المحاضرة|ملخص المحاضرة|كويز المحاضرة|كويز الفصل|الفصل)\s*[0-9٠-٩]+\s*[:–—]\s*/, '');
  }

  const LECTURE_NUMBER = /^(?:المحاضرة|الفصل)\s+(?:[\d٠-٩]+(?:\s*و\s*\d+)?|الأولى|الثانية|الثالثة|الرابعة|الخامسة|السادسة|السابعة|الثامنة|التاسعة|العاشرة|الأول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر)(?:\s*\([^:]*?\))?\s*[:—–]\s*/;
  function descriptionOf(entry) {
    const caption = content.captionOf(entry);
    return entry.kind === 'lecture' ? caption.replace(LECTURE_NUMBER, '') : caption;
  }

  function labelOf({kind, item}) {
    const label = {
      lecture: item.date || item.chapter,
      section: item.date || item.tag,
      video: item.typeArabic || item.author
    }[kind];
    return label || item.tag || item.code || item.type || KINDS[kind].name;
  }

  // File type, length, author and the like, each one once.
  function detailsOf({kind, item}) {
    const file = (item.fileType || '').toUpperCase();
    const details = [
      file,
      item.pages && `${item.pages} ${file === 'PPTX' ? 'شريحة' : 'صفحة'}`,
      /^[\d.]+\s*[KMG]B$/i.test(item.size || '') && item.size,
      kind === 'video' && (item.typeArabic || item.badge),
      ['quiz', 'exam', 'doctor'].includes(kind) && item.tag,
      item.ta,
      item.year,
      item.format,
      item.deadline
    ];
    return [...new Set(details.filter(Boolean))].map(detail => `<bdi>${escape(detail)}</bdi>`).join('');
  }

  /* Buttons and links */

  // The saved state remembers which of the lecture's own links was used; the catalogue names them.
  const LINK_ACTIONS = {
    open: ['driveViewUrl', 'localFile', 'pdfUrl', 'fileUrl', 'url'],
    drive: ['driveViewUrl'],
    preview: ['drivePreviewUrl', 'pdfUrl', 'driveViewUrl'],
    download: ['driveDownloadUrl', 'localFile', 'fileUrl'],
    lesson: ['standalone-study', 'studyManualUrl']
  };
  function recordAttribute({key}, link) {
    const known = window.PortalCatalog.get(key)?.actions || [];
    const action = LINK_ACTIONS[link]?.find(id => known.some(value => value.id === id));
    return action ? `data-action-id="${action}"` : '';
  }
  document.addEventListener('click', ({target}) => {
    const used = target.closest('[data-action-id]');
    const key = used?.closest('[data-content-key]')?.dataset.contentKey;
    if (key) window.PortalStudyRecorder.create(key).open(used.dataset.actionId);
  });

  const isOwnFile = address => new URL(address).origin === location.origin;

  function link(entry, name, label, iconName, className) {
    const address = entry.links[name];
    if (!address) return '';
    const download = name === 'download' && isOwnFile(address) ? 'download' : '';
    return `<a class="${className}" href="${escape(address)}" target="_blank" rel="noopener noreferrer" ${download} ${recordAttribute(entry, name)}
      aria-label="${escape(`${label} — ${entry.item.title}`)}" title="${escape(label)}">${icon(iconName)}<span>${label}</span></a>`;
  }

  function windowButton(entry, target, label, iconName, className) {
    const name = target === 'slides' ? `${entry.item.title} — السلايدات` : entry.item.title;
    return `<button type="button" class="${className}" data-open="${target}" ${recordAttribute(entry, target === 'video' ? 'open' : 'preview')}
      aria-label="${escape(`${label} — ${name}`)}">${icon(iconName)}<span>${label}</span></button>`;
  }

  // How the entry opens: its first pages, the provider's own window, or a new tab.
  function openingOf(entry) {
    if (portal.previews.of(entry)) return 'pages';
    if (entry.kind === 'video') return 'video';
    return ['lecture', 'section'].includes(entry.kind) && entry.item.drivePreviewUrl ? 'file' : 'tab';
  }

  function mainButton(entry) {
    const shortLabel = {video: 'شاهد', quiz: 'ابدأ', exam: 'ابدأ', doctor: 'ابدأ'}[entry.kind] || 'فتح';
    const isPowerPointOnDrive = entry.links.drive && entry.item.fileType === 'pptx';
    const button = {
      pages: () => windowButton(entry, 'pages', 'عرض الملف', 'eye', 'kn-primary'),
      file: () => windowButton(entry, 'file', 'عرض الملف', 'eye', 'kn-primary'),
      video: () => windowButton(entry, 'video', 'مشاهدة', 'play', 'kn-primary'),
      tab: () => link(entry, isPowerPointOnDrive ? 'drive' : 'open', KINDS[entry.kind].action, 'arrow-up-left', 'kn-primary')
    }[openingOf(entry)]();
    return button.replace(/<span>(.+)<\/span>/, `<span class="normal-action">$1</span><span class="mini-action" aria-hidden="true">${shortLabel}</span>`);
  }

  function markButton(entry) {
    if (!portal.progress.canMark(entry)) return '';
    const isDone = portal.progress.isDone(entry);
    const label = isDone ? 'إلغاء الاكتمال' : 'علّم كمكتمل';
    return `<button type="button" class="kn-check" data-complete aria-pressed="${isDone}" aria-label="${escape(`${label} — ${entry.item.title}`)}" title="${label}">
      ${icon(isDone ? 'circle-check-big' : 'circle-check')}<span>${label}</span>
    </button>`;
  }

  /* What belongs to the same lecture. A role with one entry opens it; with more, it lists them. */

  const ROLES = {
    lesson: {name: 'الشرح', listName: 'الشرح التفاعلي', icon: 'book-open-text'},
    summary: {name: 'الملخص', listName: 'الملخّص', icon: 'book-marked'},
    workshop: {name: 'مسائل', listName: 'ورشة المسائل', icon: 'pencil-ruler'},
    code: {name: 'الأكواد', listName: 'الأكواد', icon: 'square-code'},
    video: {name: 'فيديو', listName: 'فيديوهات الشرح', icon: 'circle-play'},
    quiz: {name: 'كويز', listName: 'الكويز', icon: 'list-checks'}
  };

  function companionLinks(entry) {
    const companions = content.companionsOf(view.course, entry);
    return Object.entries(ROLES).filter(([role]) => companions[role]?.length).map(([role, {name, icon: iconName}]) => {
      const [first, ...others] = companions[role];
      const className = `kn-shortcut kn-${role}`;
      if (others.length) {
        const label = role === 'video' ? `فيديوهات (${companions[role].length})` : name;
        return `<button type="button" class="${className}" data-companions="${role}">${icon(iconName)}${label}</button>`;
      }
      return `<a class="${className}" href="${escape(first.links.open)}" title="${escape(first.item.title)}" ${role === 'lesson' ? recordAttribute(entry, 'lesson') : ''} target="_blank" rel="noopener noreferrer">${icon(iconName)}${name}</a>`;
    }).join('');
  }

  portal.onClick('[data-companions]', button => {
    const {listName, icon: iconName} = ROLES[button.dataset.companions];
    const entries = content.companionsOf(view.course, entryOf(button))[button.dataset.companions];
    portal.dialog.open('related', listName, `<div class="linked-choices tinted" style="${courses.colours(view.course)}">
      ${entries.map(({item, links}) => {
        const caption = [item.author, item.typeArabic].filter(Boolean).join(' · ');
        return `<a class="related-choice" href="${escape(links.open)}" target="_blank" rel="noopener noreferrer" title="${escape(item.title)}">
          ${icon(iconName)}<span><bdi>${escape(item.title)}</bdi>${caption ? `<small><bdi>${escape(caption)}</bdi></small>` : ''}</span>${icon('arrow-up-left')}
        </a>`;
      }).join('')}
    </div>`);
  });

  /* The card */

  const PICTURE_ICONS = {video: 'play', lesson: 'book-open-text', guide: 'route'};

  function picture(entry) {
    const {kind, item: {title, fileType = ''}} = entry;
    const preview = portal.previews.of(entry);
    const opening = openingOf(entry);
    const target = ['pages', 'video'].includes(opening) ? `data-open="${opening}"` : 'data-details';
    return `<button type="button" class="kn-thumb ${preview ? 'kn-cover-present' : 'kn-simple-thumb'}" ${target}
      aria-label="${escape(`${preview ? 'معاينة' : 'فتح'} ${title}`)}" title="${escape(title)}">${preview
        ? `<img src="${escape(preview.cover)}" alt="" decoding="async" draggable="false">`
        : `<span class="kn-file-graphic">${icon(PICTURE_ICONS[kind] || KINDS[kind].icon)}<bdi>${escape(fileType.toUpperCase())}</bdi></span>`}
      <span class="kn-thumb-pop">${icon(kind === 'video' ? 'play' : 'expand')}</span>
    </button>`;
  }

  function card(entry, index) {
    const {kind, key, item, links} = entry;
    const toolsId = `extra-${view.course.code}-${view.tab}-${index}`;
    const title = titleOf(entry);
    const description = descriptionOf(entry);
    const details = detailsOf(entry);
    const companions = companionLinks(entry);
    return `<article class="kn-entry compact-entry${portal.progress.isDone(entry) ? ' complete' : ''}" data-entry="${index}" data-kind="${kind}" ${key ? `data-content-key="${escape(key)}"` : ''}>
      ${picture(entry)}
      <div class="kn-entry-copy">
        <h3>
          <button type="button" class="entry-fold" data-reveal="${index}" aria-expanded="false" aria-controls="${toolsId}" title="${escape(item.title)}">
            <span class="condensed-heading">
              <span class="source-label"><bdi>${escape(labelOf(entry))}</bdi><span class="read-tick">${icon('circle-check-big')}مكتمل</span></span>
              <bdi class="source-name">${escape(title)}</bdi>
            </span>
            <span class="open-hint">${icon('chevron-down')}</span>
          </button>
        </h3>
      </div>
      <div class="kn-entry-ops">${mainButton(entry)}</div>
      <div class="entry-more" id="${toolsId}" hidden>
        <div class="sub-summary">
          ${description && description !== title ? `<p><bdi>${escape(description)}</bdi></p>` : ''}
          ${details ? `<div class="kn-entry-kicker">${details}</div>` : ''}
        </div>
        ${companions ? `<div class="kn-linked">${companions}</div>` : ''}
        <div class="quiet-tools">
          ${links.slides ? windowButton(entry, 'slides', 'السلايدات', 'files', 'kn-secondary kn-slides') : ''}
          ${link(entry, 'download', 'تحميل', 'download', 'kn-square')}
          ${markButton(entry)}
          <button type="button" class="quiet-tool more-info" data-details>${icon('info')}التفاصيل</button>
        </div>
      </div>
    </article>`;
  }

  /* The tools under a card. In the grid they take a row of their own, below the row of the card. */

  const openCard = () => one('#materials .expanded');
  const toolsOf = cardElement => document.getElementById(one('[data-reveal]', cardElement).getAttribute('aria-controls'));

  function placeTools(cardElement) {
    const tools = toolsOf(cardElement);
    const oldRow = tools.closest('.grid-insert');
    if (!cardElement.classList.contains('expanded') || one('#materials').dataset.arrangement !== 'grid') {
      if (oldRow) {
        cardElement.append(tools);
        oldRow.remove();
      }
      return;
    }
    const rows = cardElement.parentElement;
    const cards = all('.kn-entry:not([hidden])', rows);
    const columns = getComputedStyle(rows).gridTemplateColumns.split(' ').length;
    const position = cards.indexOf(cardElement);
    const lastInRow = cards[Math.min(cards.length - 1, position - (position % columns) + columns - 1)];
    const row = oldRow || document.createElement('div');
    if (!oldRow) {
      const {entry, contentKey} = cardElement.dataset;
      row.className = 'grid-insert';
      Object.assign(row.dataset, {entry}, contentKey ? {contentKey} : {});
      row.append(tools);
    }
    if (lastInRow.nextElementSibling !== row) lastInRow.after(row);
  }

  function setOpen(cardElement, isOpen) {
    one('[data-reveal]', cardElement).setAttribute('aria-expanded', String(isOpen));
    cardElement.classList.toggle('expanded', isOpen);
    toolsOf(cardElement).hidden = !isOpen;
    placeTools(cardElement);
  }

  function closeTools() {
    const cardElement = openCard();
    if (cardElement) setOpen(cardElement, false);
    return cardElement;
  }

  function movePlacedTools() {
    if (view.scene === 'course' && openCard()) placeTools(openCard());
  }
  window.addEventListener('resize', movePlacedTools, {passive: true});

  // One card is open at a time, and the page moves only as far as needed to show it whole.
  portal.onClick('[data-reveal]', button => {
    const cardElement = button.closest('[data-entry]');
    const wasOpen = button.getAttribute('aria-expanded') === 'true';
    const topBefore = button.getBoundingClientRect().top;
    closeTools();
    if (wasOpen) return;
    setOpen(cardElement, true);

    const upperLimit = one('.reading-strip').offsetHeight + 8;
    const lowerLimit = window.innerHeight - 14;
    const cardTop = cardElement.getBoundingClientRect().top;
    const toolsBottom = toolsOf(cardElement).getBoundingClientRect().bottom;
    const moved = button.getBoundingClientRect().top - topBefore;
    let distance = moved;
    if (toolsBottom - moved > lowerLimit) distance = Math.min(cardTop - upperLimit, toolsBottom - lowerLimit);
    if (cardTop - distance < upperLimit) distance = cardTop - upperLimit;
    if (Math.abs(distance) > 1) window.scrollBy({top: distance, behavior: 'instant'});
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || view.scene !== 'course' || portal.router.isCovered() || event.target.id === 'library-query') return;
    const cardElement = closeTools();
    if (cardElement) one('[data-reveal]', cardElement).focus({preventScroll: true});
  });

  /* Opening and marking */

  portal.onClick('[data-open]', button => {
    const entry = entryOf(button);
    const {item, links} = entry;
    const subtitle = content.captionOf(entry);
    const file = {title: item.title, subtitle, name: `${view.course.code}-${shown().indexOf(entry) + 1}`};
    const {showFile, playVideo} = window.PortalPreviewWindow;
    ({
      pages: () => portal.previews.show(entry),
      video: () => playVideo({address: links.open, title: item.title, subtitle}),
      file: () => showFile({...file, preview: links.preview, view: links.view, download: links.download || links.open, name: `${file.name}.${item.fileType || 'pdf'}`}),
      slides: () => showFile({...file, title: `${item.title} — السلايدات`, preview: links.slides, view: links.slides, download: links.slides, name: `${file.name}.pdf`})
    })[button.dataset.open]();
  });

  function toggleMark(entry) {
    const {saved, isDone} = portal.progress.toggle(entry);
    if (!saved) portal.dialog.say('التغيير متاح في الجلسة الحالية بس. راجع حالة الحفظ.');
    else if (!portal.dialog.isOpen()) portal.dialog.say(isDone ? 'اتحفظ تقدّمك.' : 'اتشالت علامة الاكتمال.');
  }
  portal.onClick('#resources [data-complete]', button => toggleMark(entryOf(button)));

  // Changed in place, so the pressed button keeps the focus.
  function refreshMarks() {
    for (const cardElement of all('#materials .kn-entry')) {
      const entry = entryOf(cardElement);
      const isDone = portal.progress.isDone(entry);
      cardElement.classList.toggle('complete', isDone);
      const button = one('[data-complete]', toolsOf(cardElement));
      if (!button || button.getAttribute('aria-pressed') === String(isDone)) continue;
      const fresh = document.createElement('div');
      fresh.innerHTML = markButton(entry);
      for (const {name, value} of fresh.firstElementChild.attributes) button.setAttribute(name, value);
      button.innerHTML = fresh.firstElementChild.innerHTML;
    }
  }

  portal.entries = {
    shown, entryOf, card, link, setOpen, closeTools, movePlacedTools, refreshMarks, toggleMark
  };
})();
