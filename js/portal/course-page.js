/* The page of one course: its heading, its section cards, and the entries of the open section with search and filters. */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {one, all, escape, icon, courses, content, entries, view} = portal;
  const {TABS} = content;
  const ARRANGEMENT_KEY = 'kernal.notes.layout.v1';

  /* Heading */

  function progressButton(course) {
    const {percent, completed, total} = portal.progress.ofCourse(course);
    const text = `${completed} من ${total} مكتمل`;
    return `<button type="button" class="kn-progress" data-kn-progress aria-label="تفاصيل التقدم، ${text}" title="إنجاز المحاضرات المنشورة">
      <span class="kn-progress-label"><span>تقدّمك</span><bdi>${percent}%</bdi></span>
      <span class="kn-progress-track"><span style="width:${percent}%"></span></span>
      <span class="kn-done-text">${text}</span>
    </button>`;
  }

  function heading(course) {
    const {doctor, lectureTime} = window.StudentProfile.getCourseStaff(course.id);
    const day = lectureTime.split('•')[0].trim();
    const isKnown = lectureTime.includes('•');
    return `<div class="kn-heading" style="${courses.colours(course)}">
      <a class="kn-return" href="#home" title="الرجوع للرئيسية" aria-label="الرجوع للرئيسية">
        <svg class="ico home-outline" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3.25 10.6a2.7 2.7 0 0 1 .99-2.09l6.24-5.03a2.42 2.42 0 0 1 3.04 0l6.24 5.03a2.7 2.7 0 0 1 .99 2.09v8.04a2.2 2.2 0 0 1-2.2 2.2h-3.6v-6.19a1.3 1.3 0 0 0-1.3-1.3h-3.3a1.3 1.3 0 0 0-1.3 1.3v6.19h-3.6a2.2 2.2 0 0 1-2.2-2.2Z"/>
        </svg>
      </a>
      <div class="kn-stamp">${courses.picture(course)}</div>
      <div class="kn-title-group">
        <div class="kn-title-line">
          <h1 lang="en" dir="ltr" id="course-heading">${escape(courses.name(course))}</h1>
          <span class="kn-switch-here">${icon('chevron-down')}<button type="button" aria-label="تغيير المادة" title="تغيير المادة وأدوات المذاكرة" aria-haspopup="dialog" data-action="switch-course"></button></span>
          <bdi class="kn-code">${escape(course.code)}</bdi>
        </div>
        <div class="kn-byline">
          <span class="kn-teacher" title="${escape(doctor)}">${icon('user-round')}<span>${escape(doctor)}</span></span>
          <button type="button" data-kn-staff title="مواعيد المادة">${icon('calendar-days')}<span>${isKnown ? `محاضرة ${escape(day)}` : 'المواعيد'}</span>${icon('chevron-down')}</button>
        </div>
      </div>
      ${progressButton(course)}
    </div>`;
  }

  /* Section chooser. Derive both the cards and the counts from the entries this student can open. */

  const SECTIONS = {
    files: {
      title: 'Lectures', description: 'افتح ملفات الدكتور والسلايدات ورتّب مذاكرتك حسب المحاضرة.',
      counts: ['محاضرات', 'محاضرة'],
      drawing: `<path class="choice-ink" d="M39 34q0-6 6-6h31l8 9h60q7 0 7 7v50H39Z"/>
        <g transform="rotate(-8 93 54)"><rect class="choice-leaf" x="56" y="18" width="75" height="65" rx="4"/>
          <path d="M67 29h32M67 38h48M67 47h24"/></g>
        <g transform="rotate(7 107 54)"><rect class="choice-leaf" x="78" y="15" width="64" height="69" rx="4"/>
          <path d="M90 28h16M90 37h36M90 46h33"/><path class="choice-ink" d="M119 15h12v18l-6-4-6 4Z"/></g>
        <path class="choice-fill" d="M37 50h116q6 0 4 6l-7 37q-1 6-7 6H47q-6 0-7-6l-8-37q-1-6 5-6Z"/>
        <rect class="choice-leaf" x="76" y="64" width="40" height="16" rx="4"/><path d="M86 72h20"/>`
    },
    interactive: {
      title: 'Interactive Lessons', description: 'افهم كل موضوع بالترتيب وارجع للنقطة اللي محتاجها.',
      counts: ['دروس', 'درس'],
      drawing: `<rect class="choice-leaf" x="38" y="18" width="113" height="74" rx="8"/>
        <path class="choice-fill" d="M38 36V26a8 8 0 0 1 8-8h97a8 8 0 0 1 8 8v10Z"/>
        <path d="M48 27h1m7 0h1m7 0h1M94 92v9m-24 1h48M72 55l-10 9 10 9m22-18 10 9-10 9m-7-24-8 28"/>
        <path class="choice-fill" d="m116 58 41 14-16 6 13 15-9 8-13-17-8 13Z"/>
        <path d="M116 47v-4m-10 12-5-2m24-1 4-5"/>`
    },
    videos: {
      title: 'Video Lessons', description: 'اختار الفيديو المناسب للموضوع اللي بتذاكره وشوف الشرح.',
      counts: ['فيديوهات', 'فيديو'],
      drawing: `<g transform="rotate(-7 92 60)"><rect x="39" y="22" width="102" height="70" rx="7" class="choice-fill"/></g>
        <rect x="47" y="26" width="106" height="71" rx="8" class="choice-leaf"/>
        <path d="M58 85h83"/><path d="M58 85h38" stroke-width="4"/><circle cx="96" cy="85" r="4" class="choice-ink"/>
        <circle cx="100" cy="55" r="20" class="choice-fill"/><path class="choice-leaf" d="M95 46v18l14-9Z"/>`
    },
    summaries: {
      title: 'Summaries & References', description: 'راجع أهم النقط والتعريفات من الملخّصات المتاحة للمادة.',
      counts: ['مصادر', 'مصدر'],
      drawing: `<g transform="rotate(-7 98 58)"><rect x="55" y="23" width="70" height="79" rx="6" class="choice-fill"/>
        <rect x="63" y="15" width="70" height="79" rx="6" class="choice-leaf"/>
        <path d="M76 30h19m-19 10h43m-43 8h31M76 73h42M76 81h27"/>
        <rect x="76" y="55" width="37" height="9" rx="2" class="choice-fill"/>
        <path d="M108 15h12v17l-6-4-6 4Z" class="choice-ink"/></g>
        <g transform="rotate(35 140 67)"><rect x="135" y="34" width="11" height="53" rx="2" class="choice-leaf"/>
        <path d="M135 44h11v33h-11Z" class="choice-fill"/><path d="M135 87l5.5 12 5.5-12Z" class="choice-ink"/></g>`
    },
    problems: {
      title:'Worked Problems', description:'المعطيات والحل والنتيجة مكتوبين قدّامك، من أمثلة المحاضرة وشيت الدكتور والامتحانات.',
      counts:['مسائل','مسألة'], drawing:`<g transform="rotate(-5 92 58)"><rect x="43" y="16" width="81" height="84" rx="6" class="choice-leaf"/>
        <path d="M56 31h42M55 44h47M55 58h24m-24 13h30"/><rect x="99" y="46" width="54" height="57" rx="7" class="choice-fill"/>
        <rect x="106" y="54" width="40" height="12" rx="3" class="choice-leaf"/><path d="M108 76h9m-4-4v9m12-5h12m-28 13h9m8 0h12"/></g>`
    },
    quizzes: {
      title: 'Quizzes & Exams', description: 'اختبر فهمك بالأسئلة وراجع إجاباتك قبل الامتحان.',
      counts: ['اختبارات', 'اختبار'],
      drawing: `<g transform="rotate(-6 92 56)"><rect x="54" y="15" width="81" height="87" rx="8" class="choice-fill"/>
        <rect x="61" y="22" width="67" height="73" rx="3" class="choice-leaf"/>
        <path d="M78 15h8a8 8 0 0 1 16 0h9v13H78Z" class="choice-fill"/>
        <path d="M73 44l3 3 7-8m-10 22 3 3 7-8M91 44h25M91 61h21M92 78h18"/>
        <rect x="73" y="73" width="9" height="9" rx="1"/></g>
        <circle cx="137" cy="82" r="21" class="choice-ink"/><path d="m126 82 7 7 15-16" stroke="var(--nk-paper)" stroke-width="4"/>`
    },
    lab: {
      title: 'Sections & Labs', description: 'شوف ملفات السكاشن والتكليفات والتطبيقات العملية.',
      counts: ['مصادر', 'مصدر'],
      drawing: `<path class="choice-leaf" d="M34 28q0-6 6-6h106q6 0 6 6v57H34Z"/>
        <path class="choice-fill" d="M34 85h118l13 10q1 6-5 6H28q-6 0-5-6Z"/>
        <path d="M48 36h37M48 47h22M48 58h31M48 69h18M86 94h16"/>
        <path class="choice-leaf" d="M108 26h20v21l19 31q5 10-8 10H96q-12 0-7-10l19-31Z"/>
        <path d="M105 26h26m-30 33h34l12 19q5 10-8 10H96q-12 0-7-10Z" class="choice-fill"/>
        <path d="M111 69h1m14 7h1" stroke-width="4"/>`
    }
  };

  const pastPaperDrawing = `<g transform="rotate(-8 89 59)">
    <rect x="45" y="19" width="75" height="84" rx="5" class="choice-fill"/>
    <path d="M54 33h35M54 43h29"/></g>
    <path d="M66 16h62l15 16v65a5 5 0 0 1-5 5H71q-5 0-5-5Z" class="choice-leaf"/>
    <path d="M128 16v16h15" class="choice-fill"/>
    <path d="M78 34h25M79 51h4m8 0h31m-43 14h4m8 0h26m-38 14h4m8 0h20"/>
    <g transform="rotate(8 143 80)"><rect x="125" y="69" width="38" height="29" rx="4" class="choice-fill"/>
    <path d="M125 78h38m-29-13v9m20-9v9m-20 12h5m5 0h6"/></g>`;

  function illustration(tab) {
    return `<svg viewBox="0 0 192 116" aria-hidden="true" class="section-drawing" fill="none" stroke="currentColor"
      stroke-width="2.35" stroke-linejoin="round" stroke-linecap="round">
      <ellipse cx="96" cy="62" rx="80" ry="36" class="choice-orbit" transform="rotate(-13 96 62)"/>
      <path d="M23 33v10m-5-5h10M163 12v9m-4.5-4.5h9M173 51v7m-3.5-3.5h7"/>
      <circle cx="36" cy="92" r="2" class="choice-ink"/>${tab === 'past' ? pastPaperDrawing : SECTIONS[tab].drawing}</svg>`;
  }

  function countLabel(tab, n) {
    const [plural, single] = SECTIONS[tab].counts;
    const usePlural = n >= 3 && n <= 10;
    return `${n.toLocaleString('ar-EG')} ${usePlural ? plural : single}`;
  }

  function illustratedCard({title, english, about, caption, art, href, index, tab}) {
    // Only the top-level chooser marks a history entry as returning to the course home.
    const tabAttribute = tab ? `data-kn-tab="${tab}"` : '';
    return `<a class="section-choice${tab ? '' : ' quiz-route'}" ${tabAttribute} data-choice-art="${art}" href="${escape(href)}" style="--i:${index}">
      <span class="choice-art">${illustration(art)}</span>
      <span class="choice-copy"><strong>${escape(title)}</strong><span dir="ltr" lang="en">${escape(english)}</span>
        <span class="choice-about">${escape(about)}</span></span>
      <span class="choice-end"><span>${escape(caption)}</span><span class="choice-go">${icon('arrow-left')}</span></span>
    </a>`;
  }

  function sectionChoices(course) {
    const tabs = content.tabsOf(course);
    const lists = content.listsOf(course);
    const cards = tabs.map((tab, index) => {
      const info = SECTIONS[tab];
      const count = tab === 'problems' ? courses.settings(course).workedProblemCount : lists[tab].length;
      return illustratedCard({tab, index, art: tab, title: TABS[tab].name, english: info.title,
        about: info.description, href: courses.address(course, tab),
        caption: tab === 'lab' && !count ? 'شوف كل السكاشن' : countLabel(tab, count)});
    });
    return `<section class="kn-chooser" aria-labelledby="choose-heading">
      <h2 id="choose-heading">${tabs.length === 1 ? 'محتوى المادة' : 'تحب تبدأ بإيه؟'}</h2>
      <nav class="choice-grid" data-count="${tabs.length}" aria-label="أقسام المادة">${cards.join('')}</nav>
    </section>`;
  }

  function sectionHeader(course) {
    const tabs = content.tabsOf(course).map(tab => {
      const current = tab === view.tab ? ' aria-current="page"' : '';
      return `<a data-kn-tab="${tab}" href="${escape(courses.address(course, tab))}"${current}>
        ${icon(TABS[tab].icon)}<span>${escape(TABS[tab].name)}</span></a>`;
    });
    return `<nav class="reading-strip course-crumbs" aria-label="تنقّل سريع بين أقسام المادة">
      <a data-section-home href="${escape(courses.address(course))}">${icon('layout-grid')}كل الأقسام</a>
      <div class="course-tabs">${tabs.join('')}</div>
    </nav>`;
  }

  const quizShelves = [
    {key: 'quizzes', name: 'كويزات الشابترات', en: 'Chapter Quizzes', art: 'quizzes',
      about: 'اختار الشابتر وحلّ أسئلته. تقدر ترجع للشرح من السؤال.'},
    {key: 'exams', name: 'الامتحانات السابقة', en: 'Past Exams', art: 'past',
      about: 'اختار ورقة الميد أو الفاينال. لو ليها حل منشور هتلاقيه معاها.'}
  ];
  function quizChooser(course) {
    const base = courses.address(course, 'quizzes');
    const list = content.listsOf(course).quizzes;
    const shelves = course.id === 'computer-architecture' ? [...quizShelves, {key:'professor', name:'أسئلة الدكتور وإجاباتها', en:'Professor’s Question Sheets', art:'summaries', about:'نص الشيت الأصلي، المطلوب بالمصري، وإجابة إنجليزية مشروحة لكل سؤال.'}] : quizShelves;
    const cards = shelves.map((shelf, index) => {
      const isPaper = shelf.key === 'exams';
      const total = list.filter(entry => (entry.kind === 'exam') === isPaper).length;
      const noun = isPaper ? (total > 2 && total < 11 ? 'امتحانات' : 'امتحان') : (total > 2 && total < 11 ? 'كويزات' : 'كويز');
      const count = total === 2 ? (isPaper ? 'امتحانين' : 'كويزين') : `${total.toLocaleString('ar-EG')} ${noun}`;
      const caption = shelf.key === 'professor' ? '٦١ سؤال للدكتور' : total ? count : (isPaper ? 'لسه مفيش ورق منشور' : 'لسه مفيش كويزات منشورة');
      return illustratedCard({index, art: shelf.art, title: shelf.name, english: shelf.en,
        about: shelf.about, caption, href: `${base}&view=${shelf.key}`});
    });
    return `<section class="kn-chooser quiz-routes" aria-labelledby="pick-quiz-kind"><h2 id="pick-quiz-kind">تحب تحلّ إيه؟</h2>
      <nav class="choice-grid" data-count="${shelves.length}" aria-label="أنواع الأسئلة">${cards.join('')}</nav></section>`;
  }

  /* Search, filters and arrangement */

  // The kinds that a tab can be narrowed down to, when it has more than one of them.
  const CATEGORIES = {
    interactive: {lesson: 'الشرح', code: 'الأكواد', story: 'القراءة', problem: 'ورش المسائل'},
    quizzes: {quiz: 'كويزات الفصول', exam: 'الامتحانات'},
    lab: {section: 'السكاشن', assignment: 'التكليفات', practical: 'مصادر العملي'}
  };
  const EXAM_KINDS = {all: 'الكل', midterm: 'ميدتيرم', final: 'فاينال'};

  const categoryOf = ({kind, item}) => (kind === 'lesson' && item.isCompanion ? 'problem' : kind);

  function categoryButtons() {
    if (view.tab === 'quizzes') return '';
    const present = new Set(entries.shown().map(categoryOf));
    const options = Object.entries(CATEGORIES[view.tab] || {}).filter(([category]) => present.has(category));
    if (options.length < 2) return '';
    return `<div class="content-categories" role="group" aria-label="نوع المصدر">
      ${[['all', 'الكل'], ...options].map(([category, name]) => `<button type="button" data-category="${category}" aria-pressed="${category === view.category}">${name}</button>`).join('')}
    </div>`;
  }

  function arrangement() {
    try {
      return window.sessionStorage.getItem(ARRANGEMENT_KEY) === 'grid' ? 'grid' : 'list';
    } catch {
      return 'list';
    }
  }

  function arrangementButton(name, iconName, label) {
    return `<button type="button" data-arrange="${name}" title="${label}" aria-label="${label}" aria-pressed="${name === arrangement()}">${icon(iconName)}</button>`;
  }

  function toolbar(course) {
    const {searchHint} = TABS[view.tab];
    const folder = view.tab === 'files' && window.PortalMedia.safeURL(course.driveFolderUrl);
    return `<div class="kn-toolbar">
      <div class="kn-find">
        ${icon('search')}
        <input type="search" autocomplete="off" spellcheck="false" id="library-query" placeholder="${searchHint}" aria-label="${searchHint}" value="${escape(view.search)}">
        <button type="button" data-kn-clear aria-label="مسح البحث" hidden>${icon('x')}</button>
      </div>
      <div class="kn-inline-filter">${categoryButtons()}</div>
      ${view.tab === 'lab' ? `<button type="button" data-action="all-sections" class="kn-secondary kn-lab-switch">${icon('graduation-cap')}${view.allSections ? 'سكشني فقط' : 'كل السكاشن'}</button>` : ''}
      ${folder ? `<a class="kn-drive" href="${escape(folder)}" target="_blank" rel="noopener noreferrer" title="مجلد المادة" aria-label="مجلد المادة">${icon('folder-open')}<span>مجلد المادة</span></a>` : ''}
      <div class="kn-choice" role="group" aria-label="طريقة عرض المصادر">
        ${arrangementButton('list', 'list', 'عرض قائمة')}${arrangementButton('grid', 'layout-grid', 'عرض شبكة')}
      </div>
      <span id="resource-count" class="kn-sr" role="status"></span>
    </div>`;
  }

  // Study tools of Computer Graphics, and the kind of exam once only exams are listed.
  function extraTools(course) {
    const isGraphics = course.id === 'computer-graphics';
    const tools = [
      course.id === 'computer-architecture' && view.tab === 'videos' &&
        `<a class="arch-mock-entry" href="study/arch/studio.html?lecture=1&amp;view=audit&amp;range=all">${icon('list-checks')}الفيديوهات كفاية؟ شوف التغطية والنقط اللي لازم تكملها ←</a>`,
      course.id === 'computer-architecture' && view.tab === 'quizzes' && view.category === 'quiz' &&
        `<a class="arch-mock-entry" href="study/arch/quiz.html?exam=practice-40">${icon('list-checks')}<strong>امتحان تدريبي شامل</strong> · ٤٠٪ من الدرجات اختيار ←</a>`,
      view.tab === 'quizzes' && isGraphics && `<button type="button" data-action="expected">${icon('list-checks')}الأسئلة المتوقعة</button>`,
      view.tab === 'quizzes' && view.category === 'exam' && `<div class="exam-filter" role="group" aria-label="نوع الامتحانات">
        ${Object.entries(EXAM_KINDS).map(([kind, name]) => `<button type="button" data-exam-kind="${kind}" aria-pressed="${view.examKind === kind}">${name}</button>`).join('')}
      </div>`,
      view.tab === 'interactive' && isGraphics && `<button type="button" data-action="guide">${icon('book-open-text')}دليل المذاكرة</button>`
    ].filter(Boolean);
    return tools.length ? `<div class="section-extras">${tools.join('')}</div>` : '';
  }

  function matches(entry, words) {
    const {kind, item} = entry;
    if (view.tab === 'quizzes' && view.category === 'quiz') {
      if (kind === 'exam') return false;
    } else if (view.category !== 'all' && categoryOf(entry) !== view.category) return false;
    if (kind === 'exam' && view.examKind !== 'all' && item.kind !== view.examKind) return false;
    const text = portal.searchable([
      item.title, content.captionOf(entry), item.tag, item.code, item.ta, item.date, item.type,
      item.chapter, item.author, item.badge, item.typeArabic, item.group
    ].join(' '));
    return words.every(word => text.includes(word));
  }

  // Cards are drawn once; searching only hides and shows them.
  function filter() {
    entries.closeTools();
    const words = portal.wordsOf(view.search);
    const cards = all('#materials .kn-entry');
    for (const card of cards) card.hidden = !matches(entries.entryOf(card), words);
    const count = cards.filter(card => !card.hidden).length;
    one('#resource-count').textContent = `عدد النتائج: ${count}`;
    one('#nothing').hidden = count > 0;
    one('[data-kn-clear]').hidden = !view.search;
  }

  function searchFor(text) {
    view.search = text;
    one('#library-query').value = text;
    filter();
  }

  function chooseCategory(category) {
    view.category = category;
    view.examKind = 'all';
    for (const button of all('[data-category]')) button.setAttribute('aria-pressed', String(button.dataset.category === category));
    one('.section-extras')?.remove();
    one('.kn-toolbar').insertAdjacentHTML('afterend', extraTools(view.course));
    filter();
  }

  document.addEventListener('input', ({target}) => {
    if (target.id === 'library-query') searchFor(target.value);
  });
  document.addEventListener('keydown', ({key, target}) => {
    if (key === 'Escape' && target.id === 'library-query' && !portal.router.isCovered()) searchFor('');
  });
  portal.onClick('[data-kn-clear]', () => {
    searchFor('');
    one('#library-query').focus({preventScroll: true});
  });
  portal.onClick('[data-action="reset-library"]', () => {
    chooseCategory('all');
    searchFor('');
    one('#library-query').focus({preventScroll: true});
  });
  portal.onClick('[data-category]', ({dataset}) => chooseCategory(dataset.category));
  portal.onClick('[data-exam-kind]', ({dataset}) => {
    view.examKind = dataset.examKind;
    for (const button of all('[data-exam-kind]')) button.setAttribute('aria-pressed', String(button.dataset.examKind === view.examKind));
    filter();
  });
  portal.onClick('[data-arrange]', ({dataset}) => {
    one('#materials').dataset.arrangement = dataset.arrange;
    entries.movePlacedTools();
    for (const button of all('[data-arrange]')) button.setAttribute('aria-pressed', String(button.dataset.arrange === dataset.arrange));
    try {
      window.sessionStorage.setItem(ARRANGEMENT_KEY, dataset.arrange);
    } catch {
      // The choice then lasts until the page is left.
    }
  });
  portal.onClick('[data-action="all-sections"]', () => {
    Object.assign(view, {allSections: !view.allSections, category: 'all', search: ''});
    portal.router.redraw();
    one('.kn-lab-switch').focus({preventScroll: true});
  });

  /* The page */

  // A file that the doctor handed out stands in a place of its own, above the quizzes.
  function rows() {
    const cards = entries.shown().map((entry, index) => ({isApart: entry.kind === 'doctor', html: entries.card(entry, index)}));
    const htmlOf = isApart => cards.filter(card => card.isApart === isApart).map(({html}) => html).join('');
    const apart = htmlOf(true);
    return `${apart ? `<div class="kn-rows kn-apart">${apart}</div>` : ''}<div id="resources" class="kn-rows">${htmlOf(false)}</div>`;
  }

  function nothingFound() {
    if (view.tab === 'quizzes') return `<div class="kn-no-hit" id="nothing" hidden>${icon('files')}
      <p>مفيش نتائج هنا دلوقتي. جرّب تغيّر البحث أو ارجع للاختيارين.</p>
      <a href="${escape(courses.address(view.course, 'quizzes'))}">ارجع للكويزات والامتحانات</a></div>`;
    const isEmptyLab = view.tab === 'lab' && !entries.shown().length;
    return `<div class="kn-no-hit" id="nothing" hidden>${icon('scan-search')}
      <p>${isEmptyLab ? 'مفيش ملفات منشورة لسكشنك حاليًا.' : 'مفيش نتائج مطابقة.'}</p>
      <button type="button" data-action="${isEmptyLab ? 'all-sections' : 'reset-library'}">${isEmptyLab ? 'عرض كل السكاشن' : 'عرض الكل'}</button></div>`;
  }

  let workbookScript;
  function mountWorkbook(host, method = 'mount') {
    if (window.COAWorkbook) return window.COAWorkbook[method](host);
    if (!workbookScript) workbookScript = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'study/arch/workbook.js';
      script.onload = resolve;
      script.onerror = () => { workbookScript = null; reject(new Error('Workbook not loaded')); };
      document.head.append(script);
    });
    workbookScript.then(() => { if (host.isConnected) window.COAWorkbook[method](host); }).catch(() => {
      if (host.isConnected) host.innerHTML = '<p role="alert">ملف المسائل ما فتحش. ارجع للتاب وحاول تاني.</p>';
    });
  }

  portal.coursePage = {
    title: () => `${courses.name(view.course)} | كيرنال`,
    draw() {
      const {course, tab} = view;
      const top = `<header class="reading-header">${heading(course)}</header>`;
      if (!tab) return `<div class="kn-color course-desk tinted is-hub" style="${courses.colours(course)}">${top}${sectionChoices(course)}</div>`;
      if (tab === 'problems') return `<div class="kn-color course-desk tinted" style="${courses.colours(course)}">
        ${top}${sectionHeader(course)}<div id="coa-workbook" class="cw-workbook" aria-label="مسائل المادة المحلولة"><p role="status">بنجهّز المسائل المكتوبة…</p></div></div>`;
      if (tab === 'quizzes' && course.id === 'computer-architecture' && view.category === 'professor') return `<div class="kn-color course-desk tinted" style="${courses.colours(course)}">
        ${top}${sectionHeader(course)}<div class="cw-workbook ds-sheets" id="coa-doctor-sheets"><p role="status">بنجهّز أسئلة الشيت وإجاباتها…</p></div></div>`;
      if (tab === 'quizzes' && view.category === 'all') return `<div class="kn-color course-desk tinted" style="${courses.colours(course)}">
        ${top}${sectionHeader(course)}${quizChooser(course)}</div>`;
      const shelf = tab === 'quizzes' ? `<div class="quiz-shelf-head">
        <a href="${escape(courses.address(course, 'quizzes'))}">الكويزات والامتحانات</a> ‹
        <strong>${quizShelves[view.category === 'exam' ? 1 : 0].name}</strong></div>` : '';
      return `<div class="kn-color course-desk tinted" style="${courses.colours(course)}">
        ${top}${sectionHeader(course)}${tab === 'lab' ? portal.schedulePage.unconfirmedNotice() : ''}
        <div id="materials" class="kn-catalog" data-view="${tab}" data-arrangement="${arrangement()}">
          ${shelf}${toolbar(course)}${extraTools(course)}${rows()}
          ${nothingFound()}
        </div>
      </div>`;
    },
    afterDraw() {
      if (one('#materials')) filter();
      const workbook = one('#coa-workbook');
      if (workbook) mountWorkbook(workbook);
      const doctor = one('#coa-doctor-sheets');
      if (doctor) mountWorkbook(doctor,'mountDoctor');
      const active = one('.course-tabs [aria-current="page"]');
      if (active && active.parentElement.scrollWidth > active.parentElement.clientWidth) {
        active.parentElement.scrollLeft = active.offsetLeft - active.parentElement.offsetLeft - active.parentElement.clientWidth / 2 + active.offsetWidth / 2;
      }
    },
    refreshProgress() {
      one('.kn-progress').outerHTML = progressButton(view.course);
      entries.refreshMarks();
    }
  };
})();
