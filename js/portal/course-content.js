/* What each course offers: its tabs, the entries of each tab, and which entries belong to the same lecture.
 *
 * An entry is a published item together with its kind and its checked links:
 *   {kind: 'lecture', item: <as written in js/data>, key: <in the catalogue, or ''>, links: {open, download, ...}}
 */
(function () {
  'use strict';

  const portal = window.KernalPortal;
  const {safeURL} = window.PortalMedia;
  const profile = window.StudentProfile;

  // In the order of the page.
  const TABS = {
    files: {name: 'المحاضرات', shortName: 'المحاضرات', cardName: 'ملفات الدكتور', icon: 'book-open', searchHint: 'اسم المحاضرة أو رقمها'},
    interactive: {name: 'الشرح التفاعلي', shortName: 'الشرح', cardName: 'الشرح التفاعلي', icon: 'monitor-play', searchHint: 'دوّر في الشرح والأمثلة'},
    videos: {name: 'الفيديوهات', shortName: 'فيديوهات', cardName: 'الفيديوهات', icon: 'video', searchHint: 'اسم الفيديو أو المدرّس'},
    summaries: {name: 'الملخصات والمراجع', shortName: 'مراجع', cardName: 'الملخصات', icon: 'book-marked', searchHint: 'عنوان الملخّص أو المرجع'},
    problems: {name:'مسائل المادة', shortName:'المسائل', cardName:'مسائل المادة', icon:'calculator', searchHint:'مسألة أو مثال'},
    quizzes: {name: 'الكويزات والامتحانات', shortName: 'اختبارات', cardName: 'كويزات وامتحانات', icon: 'list-checks', searchHint: 'اسم الكويز أو سنة الامتحان'},
    lab: {name: 'السكاشن والعملي', shortName: 'العملي', cardName: 'السكاشن والعملي', icon: 'notebook-pen', searchHint: 'عنوان السكشن أو اسم المعيد'}
  };

  // catalogue: the type of the item in js/shared/content-catalog.js, for the kinds that keep the student's progress.
  const KINDS = {
    lecture: {name: 'محاضرة', icon: 'file-text', action: 'افتح الملف', catalogue: 'lecture'},
    section: {name: 'سكشن', icon: 'notebook-pen', action: 'افتح الملف', catalogue: 'section'},
    lesson: {name: 'شرح', icon: 'monitor-play', action: 'ابدأ الشرح'},
    guide: {name: 'دليل', icon: 'book-open-text', action: 'افتح الشرح'},
    story: {name: 'شرح', icon: 'book-open', action: 'ابدأ القراءة'},
    code: {name: 'كود', icon: 'square-code', action: 'افتح التطبيق'},
    quiz: {name: 'كويز', icon: 'list-checks', action: 'ابدأ الكويز'},
    exam: {name: 'امتحان', icon: 'file-check-2', action: 'افتح الامتحان'},
    doctor: {name: 'ملف الدكتور', icon: 'file-check-2', action: 'حل الأسئلة'},
    video: {name: 'فيديو', icon: 'circle-play', action: 'شاهد الفيديو', catalogue: 'video'},
    summary: {name: 'ملخّص', icon: 'book-marked', action: 'افتح المصدر', catalogue: 'theory-resource'},
    practical: {name: 'مصدر عملي', icon: 'file-code-2', action: 'افتح المصدر', catalogue: 'practical-resource'},
    assignment: {name: 'تكليف', icon: 'clipboard-list', action: 'افتح التكليف', catalogue: 'assignment'}
  };

  // What a course offers is chosen in js/data/course-settings.js. The rest stays out of the whole portal.
  const shows = (course, tab) => portal.courses.settings(course).tabs.includes(tab);

  const firstLink = (...addresses) => addresses.map(safeURL).find(Boolean) || '';

  function keyOf(course, kind, {id}) {
    const type = KINDS[kind].catalogue;
    if (!type || id === undefined) return '';
    const key = window.PortalCatalog.key(course.id, type, id);
    return window.PortalCatalog.get(key) ? key : '';
  }

  function entryOf(course, kind, item) {
    const key = keyOf(course, kind, item);
    const open = firstLink(
      item.localFile, item.fileUrl, item.url, item.driveViewUrl, item.sheetUrl, item.pdfUrl, item.drivePreviewUrl, item.driveDownloadUrl
    );
    return {
      kind,
      item,
      key,
      links: {
        open,
        drive: safeURL(item.driveViewUrl),
        view: firstLink(item.driveViewUrl, item.pdfUrl, open),
        preview: firstLink(item.drivePreviewUrl, item.pdfUrl, open),
        download: firstLink(item.localFile, item.driveDownloadUrl, item.sourceFile),
        slides: safeURL(item.slidesUrl),
        lesson: shows(course, 'interactive') ? firstLink(window.PortalContentLinks.studyPage(key), item.studyManualUrl) : ''
      }
    };
  }

  /* Lists of entries, one for each tab */

  const cache = new Map();
  window.addEventListener('studentProfileChanged', () => cache.clear());

  function readLists(course, allSections) {
    const {chapterQuizzes, pastExams, doctorFiles, interactiveHub = {}} = window.COURSE_POWER_DATA[course.id] || {};
    const hub = interactiveHub.status === 'coming-soon' ? {} : interactiveHub;
    const published = portal.courses.settings(course).studyLectures;
    const visible = id => !published || published.includes(Number(id));
    const entries = (kind, items = []) => items
      .filter(item => !['lesson', 'story', 'code', 'video', 'summary', 'quiz', 'exam'].includes(kind) || (kind === 'exam' && item.archivePaper) || visible(item.lectureId))
      .map(item => entryOf(course, kind, item)).filter(({links}) => links.open);
    const ownItems = items => (allSections ? items : profile.ownSectionItems(course.id, items));
    // The notes of a lecture speak of its lesson, so both are shown or neither is.
    const lectures = (course.lectures || []).filter(({chapter}) => chapter !== 'Textbook')
      .map(lecture => (shows(course, 'interactive') ? lecture : {...lecture, notes: ''}));

    const interactive = [...entries('lesson', hub.items), ...entries('story', hub.storyItems), ...entries('code', hub.codeItems)];
    const mainPage = safeURL(hub.mainUrl);
    if (!published && mainPage && !interactive.some(({links}) => links.open === mainPage)) {
      interactive.unshift(entryOf(course, 'guide', {title: hub.mainLabel || 'شرح المادة', sub: hub.desc, url: hub.mainUrl}));
    }
    const lists = {
      // A lecture is announced before its file is ready.
      files: lectures.map(lecture => {
        const entry = entryOf(course, 'lecture', lecture);
        if (!visible(lecture.id)) entry.links.lesson = '';
        return entry;
      }),
      interactive,
      videos: entries('video', course.videoExplanations),
      summaries: entries('summary', course.resources),
      problems: [], // This tab mounts the continuous worked-problem reader rather than a resource list.
      quizzes: [...entries('doctor', doctorFiles), ...entries('quiz', chapterQuizzes), ...entries('exam', pastExams)],
      lab: [
        ...entries('section', ownItems(course.sections)),
        ...entries('assignment', ownItems(course.assignments)),
        ...entries('practical', course.practicalResources)
      ]
    };
    return Object.fromEntries(Object.entries(lists).map(([tab, list]) => [tab, shows(course, tab) ? list : []]));
  }

  function listsOf(course, {allSections = false} = {}) {
    const name = `${course.id}${allSections ? ' all' : ''}`;
    if (!cache.has(name)) cache.set(name, readLists(course, allSections));
    return cache.get(name);
  }

  function tabsOf(course) {
    const lists = listsOf(course);
    // A section without files of its own still has a tab: the files of the other sections are there.
    const hasLab = shows(course, 'lab') && [course.sections, course.assignments, course.practicalResources].some(items => items?.length);
    const hasProblems = shows(course, 'problems') && portal.courses.settings(course).workedProblemCount > 0;
    return Object.keys(TABS).filter(tab => lists[tab].length || (tab === 'lab' && hasLab) || (tab === 'problems' && hasProblems));
  }

  /* Entries that belong to one lecture. Each course numbers its material in its own way, so each has its own rule. */

  const parameter = ({links}, name) => new URL(links.open).searchParams.get(name);
  const numbers = (text, pattern) => (text?.match(pattern) || []).slice(1).map(Number);

  const COMPANIONS = {
    'computer-architecture': ({id}, lists) => ({
      summary: lists.summaries.filter(({item}) => item.lectureId === id),
      video: lists.videos.filter(({item}) => item.lectureId === id),
      quiz: lists.quizzes.filter(({item}) => item.lectureId === id)
    }),
    // Chapter 3 has two lectures, so its videos and quizzes also name the part.
    'computer-graphics': ({id, title}, lists) => {
      const [namedChapter] = numbers(title, /^Chapter\s+(\d+)/i);
      const chapter = namedChapter || (id <= 2 ? id : 0);
      const part = {3: 1, 4: 2}[id];
      const isSamePart = ([itemChapter, itemPart]) => chapter > 0 && itemChapter === chapter && (!part || itemPart === part);
      return {
        summary: lists.summaries.filter(entry => parameter(entry, 'lecture') === String(id)),
        workshop: lists.interactive.filter(({item}) => item.isCompanion && (
          numbers(item.code, /^LEC\s+(\d+)\s*·\s*LAB/)[0] === id || numbers(item.code, /^CH\s+(\d+)\s*·\s*LAB/)[0] === chapter
        )),
        video: lists.videos.filter(({item}) => isSamePart(numbers(item.badge, /^Chapter\s+(\d+)(?:\s*·\s*Part\s*(\d+))?/i))),
        quiz: lists.quizzes.filter(({kind, item}) => kind === 'quiz' && isSamePart(numbers(item.code, /^CH\s+(\d+)(?:\s*·\s*(\d+))?/)))
      };
    },
    'data-structure': ({chapter}, lists) => {
      const [number] = numbers(chapter, /^Lecture\s+(\d+)$/i);
      if (!number) return {};
      return {
        code: lists.interactive.filter(entry => entry.kind === 'code' && parameter(entry, 'lecture') === String(number)),
        video: lists.videos.filter(({item}) => item.group?.startsWith(`المحاضرة ${number}:`)),
        quiz: lists.quizzes.filter(({item}) => item.code === `LEC ${String(number).padStart(2, '0')}`)
      };
    },
    'report-writing': ({id}, lists) => {
      const lesson = {6: 5, 7: 6}[id] || id;
      return {quiz: lists.quizzes.filter(entry => parameter(entry, 'lecture') === String(lesson))};
    },
    // The first three chapters are divided into units; a chapter starts at its first unit.
    'operating-system': ({id}, lists) => ({
      lesson: lists.interactive.filter(entry => parameter(entry, 'unit') === {1: 'os-01', 2: 'os-09', 3: 'os-13'}[id])
    })
  };

  // {lesson, summary, workshop, code, video, quiz}: the entries of each role that this lecture has.
  function companionsOf(course, {kind, item, links}) {
    if (kind !== 'lecture' || !shows(course, 'interactive')) return {};
    const lists = listsOf(course);
    const lesson = links.lesson
      ? [lists.interactive.find(entry => entry.links.open === links.lesson) || {kind: 'lesson', item: {title: item.title}, links: {open: links.lesson}}]
      : [];
    return {lesson, ...COMPANIONS[course.id]?.(item, lists)};
  }

  const captionOf = ({item}) => item.arabicTitle || item.subtitle || item.sub || item.notes || item.description || '';

  portal.content = {TABS, KINDS, shows, listsOf, tabsOf, companionsOf, captionOf};
})();
