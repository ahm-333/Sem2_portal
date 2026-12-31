/* CS221: a continuous topic-led lecture. The two originals are references, not the reading sequence. */
(function () {
  'use strict';

  const esc = window.PortalUI.escapeHtml;
  const {page, text} = window.KernalStudy;
  // A short name or formula never breaks over two lines.
  const english = body => `<bdi dir="ltr" lang="en"${body.length > 22 ? '' : ' class="rd-whole"'}>${body}</bdi>`;
  const inline = text?.createFormatter({
    term: english,
    formula: english,
    bold: body => `<mark>${body}</mark>`
  });
  const UNITS = /(\d[\d,.]*) (bits?|bytes?|words?|lines?|sets?|ways?|KB|MB|GB|KiB|MiB|GiB|GHz|MHz|ns|ms|μs)\b/gi;
  const keepUnits = line => line.split('`').map((part, index) => (index % 2 ? part : part.replace(UNITS, '`$1 $2`'))).join('`');
  const format = line => inline(keepUnits(String(line).replace(/\b(M0|JUMP)\+/g, '`$1+`'))).replace(
    /((?:ال)?شكل\s+(\d+\.\d+))/g,
    (wording, label, number) => window.COAVisuals?.figures?.[number]
      ? `<a class="rr-figure-ref" data-view-figure="${number}" href="${esc(window.COAVisuals.figures[number].source)}">${label}</a>` : wording
  );
  const arabicParagraphs = value => value.split('\n').map(line => `<p dir="rtl" lang="ar">${format(line)}</p>`).join('');
  function englishParagraphs(value, keys) {
    // A labelled comparison is a list of definitions, not one line of prose.
    const lines = String(value || '').split('\n').flatMap(line => line.split(/(?:\.\s+|;\s+)(?=[A-Za-z][A-Za-z /&–-]{0,35}:\s)/));
    if (lines.length > 1 && lines.every(line => /^[A-Za-z][A-Za-z /&–-]{0,35}:\s/.test(line))) {
      return `<dl class="rd-labelled-answer" lang="en" dir="ltr">${lines.map(line => {
        const colon = line.indexOf(':');
        return `<div><dt>${esc(line.slice(0,colon))}</dt><dd>${highlight(line.slice(colon+1).trim().replace(/\.?$/,'.'),keys)}</dd></div>`;
      }).join('')}</dl>`;
    }
    return lines.map(line => `<p dir="ltr" lang="en">${highlight(line,keys)}</p>`).join('');
  }
  let chapterNumber = '1';
  const linkTo = q => `quiz.html?chapter=${chapterNumber}&amp;set=${q.group}&amp;q=${q.id}`;
  const topicUrl = topic => `quiz.html?chapter=${chapterNumber}&amp;set=topic-${topic.id}`;
  const highlight = (value, keys = []) => {
    let html = esc(value);
    for (const key of keys) {
      if (key && value.includes(key)) html = html.replace(esc(key), `<mark>${esc(key)}</mark>`);
    }
    return html;
  };


  // Small signs for the contents and the controls. The teaching content comes exclusively from the lesson pack.
  const paths = {
    book: '<path d="M3 5.5q5-2 9 .5 4-2.5 9-.5v13q-5-1.5-9 .5-4-2-9-.5zM12 6v13"/>',
    cue: '<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6M7 10h6"/>',
    pen: '<path d="m4 16-1 5 5-1L20 8l-4-4zM13 7l4 4M4 16l4 4"/>',
    recall: '<rect x="7" y="3" width="13" height="15.5" rx="2.5"/><path d="M4 6v13a2 2 0 0 0 2 2h11M10.5 8h6M10.5 12h4"/>',
    map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',
    source: '<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h6"/>',
    back: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    next: '<path d="M20 12H5m6-6-6 6 6 6"/>',
    stack: '<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>'
  };
  const glyph = name => `<svg class="rr-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
  const pad = n => String(n).padStart(2, '0');
  // The English name stays intact for the exam; its Arabic meaning follows it. Both start where the Arabic text starts.
  function headingPair(english, arabic) {
    if (!arabic) return `<bdi lang="en" dir="ltr">${esc(english)}</bdi>`;
    return `<span class="rr-heading-pair"><bdi lang="en" dir="ltr">${esc(english)}</bdi>
      <bdi class="rr-title-ar arch-ar" lang="ar" dir="rtl">${esc(arabic)}</bdi></span>`;
  }

  const relatedFigures = (...values) => window.COAVisuals.many(window.COAVisuals.refs(...values));
  const figureGroup = (primary, ...values) => window.COAVisuals.many([primary, ...window.COAVisuals.refs(...values)]);
  const enableFigureViewer = root => window.COAVisuals.enable(root);


  function chapterVideos(lesson) {
    const guide = lesson.videoCoverage;
    if (!guide?.videos.length) return '';
    return `<details class="rr-video-guide"><summary>فيديوهات الفصل · ${guide.videos.length}</summary>
      <p>${format(guide.note)}</p>
      <ul>${guide.videos.map(video => `<li><a href="${esc(video.url)}" target="_blank" rel="noopener noreferrer">
        <bdi dir="ltr">${esc(video.originalTitle || video.title)}</bdi> ↗</a><small dir="ltr" lang="en">${esc(video.scopeLabel)}</small>
        <small>${esc(video.author)} · ${esc(video.language)}${video.duration ? ' · '+esc(video.duration) : ''}</small></li>`).join('')}</ul></details>`;
  }

  function examReferences(topic) {
    if (!topic.pastRefs?.length) return '';
    const bank = Object.values(window.ARCH_PAST_EXAMS || {}).flatMap(pack => pack.questions);
    const items = topic.pastRefs.map(id => bank.find(q => q.id === id)).filter(Boolean);
    if (!items.length) return '';
    return `<details class="rr-real-exams"><summary>إزاي جات في الامتحان؟ · ${items.length}</summary>${items.map(q => `<article>
      <small dir="ltr" lang="en">${esc(q.source)} · ${esc(q.num)}</small><h4 dir="ltr" lang="en">${esc(q.q)}</h4>
      ${q.context ? `<p dir="ltr" lang="en">${esc(q.context)}</p>` : ''}
      ${q.options ? `<ol type="A" dir="ltr" lang="en">${q.options.map(value => `<li>${esc(value)}</li>`).join('')}</ol>` : ''}
      <details><summary>قارن الحل وافهم السبب</summary><div dir="ltr" lang="en">${(q.options ? [q.options[q.correct]] : q.modelAnswerEn).map(value => `<p>${esc(value)}</p>`).join('')}</div>
        ${q.whyPoints.map(line => `<p class="arch-ar" dir="rtl">${format(line)}</p>`).join('')}${relatedFigures(q.q,q.origin,q.modelAnswerEn,q.whyPoints)}</details>
      <a href="quiz.html?exam=${esc(q.examId)}&amp;q=${esc(q.id)}">حل نفس السؤال في الامتحان ←</a></article>`).join('')}</details>`;
  }

  // What the doctor told the students about the final exam. It holds for every chapter.
  const EXAM_NOTE = 'الدكتور قال إن الاختياري عليه 24 درجة، والباقي مقالي بإجابات قصيرة من غير رغي، ومواضيع الامتحان من الأسئلة اللي بعد المحاضرات.';

  function chapterIntro(lesson) {
    const opening = lesson.overview;
    if (!opening) return '';
    return `<section class="rr-chapter-intro" aria-labelledby="rr-opening-title">
      <h2 id="rr-opening-title">${headingPair(opening.title, opening.arTitle)}</h2>
      <div class="rr-opening-copy arch-ar">${opening.paragraphs.map(arabicParagraphs).join('')}</div>
      <p class="rr-english-overview" dir="ltr" lang="en">${esc(opening.english)}</p>
      <ul class="rr-intro-foot arch-ar" lang="ar" dir="rtl">
        <li><b>المطلوب:</b> ${format(lesson.scopeNote)}</li>
        <li><b>شكل الامتحان:</b> ${format(EXAM_NOTE)}</li>
      </ul></section>`;
  }

  function detailRun(topic, lesson) {
    const run = topic.detailRun;
    if (!run) return '';
    const shown = [run.figure, topic.leadFigure];
    return `<section class="rr-follow" aria-labelledby="${esc(topic.id)}-follow">
      <header class="rr-follow-heading"><h3 id="${esc(topic.id)}-follow">${headingPair(run.title, run.arTitle)}</h3>
        <a href="../../${esc(lesson.pdfPath)}#page=${run.sourceSlide}" target="_blank" rel="noopener">سلايد <bdi>${run.sourceSlide}</bdi> ↗</a></header>
      ${run.figure ? window.COAVisuals.card(run.figure) : ''}
      <ol class="rr-follow-steps">${run.steps.map((step, index) => `<li>
        <h4><span class="rr-step-index" aria-hidden="true">${index + 1}</span>${headingPair(step.heading, step.arHeading)}</h4>
        <div class="arch-ar" dir="rtl" lang="ar">${arabicParagraphs(step.body)}</div>
        ${window.COAVisuals.many([...(step.figures || []), ...window.COAVisuals.refs(step.body).filter(ref => !shown.includes(ref))])}
        <p class="rr-en-detail" lang="en" dir="ltr">${esc(step.en)}</p></li>`).join('')}</ol></section>`;
  }

  function chapterCover(lesson) {
    return `<header class="rr-cover">
      <p class="rr-cover-kicker"><span class="rr-code" lang="en" dir="ltr">CS221</span><bdi lang="en" dir="ltr">Chapter ${esc(lesson.chapterId || 1)}</bdi></p>
      <h2>${headingPair(lesson.subtitle, lesson.subtitleAr)}</h2>
      <div class="rr-cover-foot">
        <div class="rr-cover-nav" id="reader-links"></div>
        ${lesson.problemsId ? '<a class="rr-front-problems" href="#worked-index">مسائل الفصل المحلولة ↓</a>' : ''}
      </div>
    </header>`;
  }

  function sectionTitle(place, section, title, arabic) {
    return `<header class="rr-title">
      <p class="rr-section-line"><span>${esc(place)}</span><bdi lang="en" dir="ltr">${esc(section)}</bdi></p>
      <h2>${headingPair(title, arabic)}</h2>
    </header>`;
  }

  function nextTopic(lesson, topic) {
    const next = lesson.topics[lesson.topics.indexOf(topic) + 1];
    return `<a class="rr-next" href="#${next ? next.id : 'recap'}">
      <span>التالي</span>${next ? headingPair(next.title, next.titleAr) : headingPair('Chapter Summary', 'خلاصة الفصل')}${glyph('next')}
    </a>`;
  }

  function sourceNotes(group, lesson) {
    const notes = group.refs.map(n => lesson.slides[n - 1]);
    const pages = notes.flatMap(n => n.nbPages);
    const first = Math.min(...pages);
    const printedFirst = first + (lesson.bookOffset || 0);
    const last = Math.max(...pages) + (lesson.bookOffset || 0);
    const start = notes[0].sourcePage || Math.min(...group.refs);
    return `<details class="arch-depth" data-refs="${group.refs.join(' ')}">
      <summary dir="ltr" lang="en">${headingPair(group.label, group.titleAr)}</summary>
      <div class="arch-depth-body">
        ${notes.map(note => `
          <section data-source-note="${note.num}">
            <dl class="arch-ar">${note.points.map(point => `<div>
              <dt lang="en" dir="ltr">${esc(point.term)}</dt><dd dir="rtl" lang="ar">${format(point.desc)}</dd>
            </div>`).join('')}</dl>
            ${note.depth.paragraphs.map(line => `<p class="arch-ar" dir="rtl" lang="ar">${format(line)}</p>`).join('')}
            ${note.topicId === 'chip-layout' ? figureGroup('5.5',note) + window.COAVisuals.card('5.6') : relatedFigures(note)}
            <div dir="ltr" lang="en" class="arch-en-notes">${note.notebook.lines.map(line => `<p>${esc(line.en)}</p>`).join('')}</div>
          </section>`).join('')}
        <div class="arch-actions">
          <a href="../../${esc(lesson.bookPath)}#page=${first}" target="_blank" rel="noopener">الكتاب ص <bdi>${printedFirst === last ? printedFirst : `${printedFirst}–${last}`}</bdi> ↗</a>
          <a href="../../${esc(lesson.pdfPath)}#page=${start}" target="_blank" rel="noopener">${lesson.bookOnly ? 'الصفحة الأصلية' : 'المحاضرة الأصلية'} ↗</a>
        </div>
      </div>
    </details>`;
  }

  // The questions of a topic stand below its explanation and again in the quiz at the end of the chapter:
  // one deck with one set of saved answers, shown in two places.
  const deckHost = (topic, place) => `<div class="rr-quiz" data-deck="${esc(topic.id)}" data-instance="${place}"
      role="region" aria-label="${esc(`أسئلة ${topic.title}`)}"></div>`;
  const deckSize = (topic, questions) => topic.practice.filter(id => questions.has(id)).length;

  function topicPractice(topic, questions) {
    const count = deckSize(topic, questions);
    if (!count) return '';
    return `<section class="rd-practice" id="${topic.id}-practice" aria-labelledby="${topic.id}-practice-title">
      <div class="arch-assess-title"><h3 class="rd-group-name" id="${topic.id}-practice-title">أسئلة الجزء ده</h3>
        <a href="${topicUrl(topic)}">كلهم في صفحة واحدة (${count})</a></div>
      ${deckHost(topic, 'topic')}
    </section>`;
  }

  function questionsHtml(topic, questions) {
    const count = deckSize(topic, questions);
    if (!count) return '';
    return `<section class="arch-assess" id="${topic.id}-questions">
      <div class="arch-assess-title"><h3>${headingPair(topic.title, topic.titleAr)}</h3>
        <a href="${topicUrl(topic)}">افتح أسئلة الجزء (${count})</a></div>
      ${deckHost(topic, 'chapter')}
    </section>`;
  }

  // Some papers number their questions Q1 and some only 1.
  const questionNumber = q => `Q${String(q.num).replace(/^Q/i, '')}`;
  const sourceName = q => (q.id.startsWith('plus-') || q.id.startsWith('dr10-')) ? q.source : ({
    doctor: 'Dr. Nabil · Sheet', mid: 'Midterm 2026', review: 'Book review', problem: 'Book problem',
    archive: q.source, external: q.source, textbook: q.source, 'exam-variant': q.source, practice: 'Practice · not a past exam'
  })[q.group] || q.source;

  function startTopicQuizzes(root, lesson, questions) {
    // Same bank indices as the practice page. An inline answer never renumbers a past attempt.
    const key = `sem2_arch_chapter_quiz_v3_${lesson.chapterId || '1'}`;
    const draftKey = `${key}_drafts`;
    const refs = new Map([...questions.keys()].map((id, i) => [id, i]));
    const decks = new Map(lesson.topics.map(topic => [topic.id, {
      rows: topic.practice.map(id => questions.get(id)).filter(Boolean), position: 0
    }]));
    const hosts = [...root.querySelectorAll('[data-deck]')];
    const openAnswers = new Set();
    const readRecord = store => {
      const value = page.readJson(store, {});
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    };
    let answers = readRecord(key);
    let drafts = readRecord(draftKey);

    function updateRecord(store, q, value) {
      const record = readRecord(store);
      const index = refs.get(q.id);
      if (value === undefined) delete record[index];
      else record[index] = value;
      page.writeJson(store, record);
      return record;
    }
    const isMarked = q => {
      const a = answers[refs.get(q.id)];
      return q.options ? Number.isInteger(a) && a >= 0 && a < q.options.length : ['correct', 'wrong'].includes(a);
    };
    const isCorrect = q => isMarked(q) && answers[refs.get(q.id)] === (q.options ? q.correct : 'correct');
    const letter = index => String.fromCharCode(65 + index);

    function optionsHtml(q, marked, answer) {
      return `<div class="arch-picks rr-quiz-options" dir="ltr" lang="en" role="group" aria-label="Answer options">${q.options.map((option, n) => {
        const right = marked && n === q.correct;
        const wrong = marked && n === answer && n !== q.correct;
        return `<button type="button" data-pick="${n}" class="${right ? 'arch-right' : wrong ? 'arch-wrong' : ''}" ${marked ? 'disabled' : ''}>
          <b>${letter(n)}</b><span>${esc(option)}</span>${right ? '<em>✓ Correct</em>' : wrong ? '<em>✕ Your answer</em>' : ''}</button>`;
      }).join('')}</div>`;
    }

    function writtenHtml(q, fieldId, draft, show) {
      return `<div class="rr-quiz-written">
        ${q.hint && !show ? `<details class="arch-hint arch-ar"><summary>محتاج تلميح؟</summary><p dir="rtl" lang="ar">${format(q.hint)}</p></details>` : ''}
        <label for="${fieldId}">جرّب تكتب إجابتك بالإنجليزي</label>
        <textarea id="${fieldId}" data-inline-draft dir="ltr" lang="en" rows="2" placeholder="Short phrases only…">${esc(draft)}</textarea>
        ${show ? '' : '<button type="button" class="rr-show-model" data-show-model>قارن بالإجابة المقترحة</button>'}
      </div>`;
    }

    function solutionHtml(q, show, answer) {
      if (!show) return '';
      const isChoice = Boolean(q.options);
      const correct = isCorrect(q);
      const verdict = isChoice ? `${correct ? 'Correct' : 'Incorrect'} · Answer ${letter(q.correct)}` : 'Suggested answer';
      const model = isChoice ? [q.options[q.correct]] : q.modelAnswerEn;
      return `<div class="arch-short-answer rr-quiz-feedback" data-result="${isChoice && !correct ? 'wrong' : 'shown'}">
        <div dir="ltr" lang="en" role="status"><strong class="arch-verdict" tabindex="-1">${esc(verdict)}</strong>
          ${model.map(line => `<p>${esc(line)}</p>`).join('')}</div>
        ${q.keywords && !isChoice ? `<p class="arch-keywords" dir="ltr" lang="en"><b>Key terms:</b> ${esc(q.keywords)}</p>` : ''}
        <div class="arch-ar" lang="ar" dir="rtl">${q.whyPoints.map(arabicParagraphs).join('')}</div>
        ${isChoice ? '' : `<div class="rr-selfgrade" role="group" aria-label="قيّم إجابتك بعد المقارنة">
          <span>بعد المقارنة قيّم إجابتك:</span>
          <button type="button" data-self-grade="correct" aria-pressed="${answer === 'correct'}">✓ جاوبت صح</button>
          <button type="button" data-self-grade="wrong" aria-pressed="${answer === 'wrong'}">↻ محتاج أراجعها</button>
        </div>`}
        <div class="arch-actions"><button type="button" data-retry>حاول تاني</button>
          <a class="arch-answer-link" href="${linkTo(q)}">افتح السؤال في البنك</a></div>
      </div>`;
    }

    function draw(host) {
      const {rows, position} = decks.get(host.dataset.deck);
      if (!rows.length) return;
      const q = rows[position];
      const n = refs.get(q.id);
      const marked = isMarked(q);
      const answer = answers[n];
      const show = marked || openAnswers.has(q.id);
      const done = rows.filter(isMarked).length;
      const correct = rows.filter(isCorrect).length;
      const id = `inline-${host.dataset.instance}-${host.dataset.deck}`;
      const draft = typeof drafts[n] === 'string' ? drafts[n] : '';
      const kind = q.options ? (q.type === 'tf' ? 'صح وغلط' : 'اختيار') : 'كتابي';
      const finished = done === rows.length;
      host.innerHTML = `<article class="rr-quiz-paper" data-item="${esc(q.id)}" data-origin="${esc(q.group)}">
        <div class="rr-quiz-top"><span class="rr-question-count">سؤال <bdi dir="ltr">${position + 1} / ${rows.length}</bdi></span>
          <span class="rr-score" aria-live="polite">جاوبت ${done} · صح ${correct}</span></div>
        <div class="rr-quiz-track" aria-hidden="true"><span style="width:${100 * done / rows.length}%"></span></div>
        <div class="rr-quiz-face">
          <div class="rr-quiz-meta"><bdi lang="en" dir="ltr">${esc(sourceName(q))} · ${esc(questionNumber(q))}</bdi><small>${kind}</small></div>
          ${q.context ? `<p class="arch-context rr-quiz-context" dir="ltr" lang="en">${esc(q.context)}</p>` : ''}
          <h4 class="rr-quiz-prompt" id="${id}-prompt" lang="en" dir="ltr" tabindex="-1">${esc(q.q)}</h4>
          ${q.sourceUrl ? `<a class="rr-source-url" href="${esc(q.externalUrl || ('../../'+q.sourceUrl))}" target="_blank" rel="noopener">المصدر أو موضع الفكرة ↗</a>` : ''}
          ${window.COAVisuals.question(q,show)}
          ${q.options ? optionsHtml(q, marked, answer) : writtenHtml(q, `${id}-draft`, draft, show)}
          ${solutionHtml(q, show, answer)}
        </div>
        <nav class="rr-page-turn" aria-label="التنقل بين أسئلة الجزء">
          <button type="button" data-turn="-1" ${position === 0 ? 'disabled' : ''}>${glyph('back')}<span>السابق</span></button>
          <label class="rr-quiz-jump"><span class="sr-only">انتقل لسؤال</span>
            <select dir="ltr" aria-label="انتقل لسؤال">${rows.map((row, i) =>
              `<option value="${i}" data-origin="${esc(row.group)}" ${i === position ? 'selected' : ''}>${i + 1} / ${rows.length}${isMarked(row) ? (isCorrect(row) ? ' · ✓' : ' · ↻') : ''}</option>`).join('')}
            </select>
          </label>
          <button type="button" data-turn="1" ${position === rows.length - 1 ? 'disabled' : ''}><span>التالي</span>${glyph('next')}</button>
        </nav>
        ${finished ? `<p class="rr-quiz-finish" role="status">خلصت كويز الجزء ده. الصح ${correct} من ${rows.length}، والكتابي محسوب حسب تقييمك.</p>` : ''}
      </article>`;
    }

    // Both places of a deck show the same question and the same answers.
    function refresh(topicId) {
      for (const host of hosts) {
        if (!topicId || host.dataset.deck === topicId) draw(host);
      }
    }
    function turn(host, direction, exact = false) {
      const deck = decks.get(host.dataset.deck);
      const next = exact ? direction : deck.position + direction;
      if (!Number.isInteger(next) || next < 0 || next >= deck.rows.length || next === deck.position) return;
      deck.position = next;
      refresh(host.dataset.deck);
      host.querySelector('.rr-quiz-prompt').focus({preventScroll: true});
      const bar = document.querySelector('.cg-topbar').offsetHeight;
      const rail = window.matchMedia('(max-width: 900px)').matches ? root.querySelector('.rr-rail').offsetHeight : 0;
      if (host.getBoundingClientRect().top < bar + rail) host.scrollIntoView({block: 'start', behavior: 'instant'});
    }
    function locate(host) {
      const deck = decks.get(host.dataset.deck);
      return deck.rows[deck.position];
    }

    root.addEventListener('click', event => {
      const button = event.target.closest('button');
      const host = button?.closest('[data-deck]');
      if (!host) return;
      const q = locate(host);
      const data = button.dataset;
      if ('turn' in data) return turn(host, Number(data.turn));
      if ('pick' in data && !isMarked(q)) {
        answers = updateRecord(key, q, Number(data.pick));
      } else if ('showModel' in data) {
        openAnswers.add(q.id);
      } else if (['correct', 'wrong'].includes(data.selfGrade)) {
        answers = updateRecord(key, q, data.selfGrade);
      } else if ('retry' in data) {
        answers = updateRecord(key, q, undefined);
        openAnswers.delete(q.id);
      } else return;
      refresh(host.dataset.deck);
      const focus = 'retry' in data ? '[data-pick], textarea' : 'selfGrade' in data ? `[data-self-grade="${data.selfGrade}"]` : '.arch-verdict';
      host.querySelector(focus)?.focus({preventScroll: true});
    });
    root.addEventListener('input', event => {
      const field = event.target.closest('[data-inline-draft]');
      if (!field) return;
      const host = field.closest('[data-deck]');
      drafts = updateRecord(draftKey, locate(host), field.value);
      // Keep the other place of the deck up to date without redrawing the active textarea.
      for (const copy of hosts) {
        if (copy === host || copy.dataset.deck !== host.dataset.deck) continue;
        const other = copy.querySelector('[data-inline-draft]');
        if (other) other.value = field.value;
      }
    });
    root.addEventListener('change', event => {
      const jump = event.target.closest('.rr-quiz-jump select');
      if (jump) turn(jump.closest('[data-deck]'), Number(jump.value), true);
    });
    root.addEventListener('keydown', event => {
      const host = event.target.closest('[data-deck]');
      if (!host || event.target.closest('input, textarea, select') || event.altKey || event.ctrlKey || event.metaKey) return;
      const dir = {ArrowLeft: 1, ArrowRight: -1}[event.key];
      if (!dir) return;
      event.preventDefault();
      turn(host, dir);
    });

    // A predominantly horizontal gesture turns the page. Vertical scrolling and text editing stay native.
    let touch = null;
    root.addEventListener('touchstart', event => {
      touch = null;
      const host = event.target.closest('[data-deck]');
      if (!host || event.touches.length !== 1 || event.target.closest('button, textarea, input, select, a, summary')) return;
      const point = event.touches[0];
      touch = {host, x: point.clientX, y: point.clientY, id: point.identifier};
    }, {passive: true});
    root.addEventListener('touchcancel', () => { touch = null; }, {passive: true});
    root.addEventListener('touchend', event => {
      const start = touch;
      touch = null;
      if (!start || event.touches.length || window.getSelection()?.isCollapsed === false) return;
      const point = [...event.changedTouches].find(p => p.identifier === start.id);
      if (!point) return;
      const dx = point.clientX - start.x;
      const dy = point.clientY - start.y;
      if (Math.abs(dx) > 65 && Math.abs(dx) > 2 * Math.abs(dy)) turn(start.host, dx > 0 ? 1 : -1);
    }, {passive: true});
    window.addEventListener('storage', event => {
      if (event.key !== key && event.key !== draftKey && event.key !== null) return;
      answers = readRecord(key);
      drafts = readRecord(draftKey);
      for (const host of hosts) {
        if (host.contains(document.activeElement) && document.activeElement.matches('textarea')) continue;
        draw(host);
      }
    });
    refresh();
  }

  function inlineDiagram(figure, topic) {
    if (!figure) return '';
    if (figure === 'word') {
      return `<figure class="arch-bit-diagram" dir="ltr" lang="en">
        <figcaption>IAS instruction word · 40 bits</figcaption>
        <div class="arch-word-halves">${['Left', 'Right'].map((name, index) => `
          <div><strong>${name} instruction · 20 bits</strong>
            <div class="arch-encoding">
              <span>Opcode<b>8 bits</b><small>${index ? '20–27' : '0–7'}</small></span>
              <span>Address<b>12 bits</b><small>${index ? '28–39' : '8–19'}</small></span>
            </div>
          </div>`).join('')}</div>
        <p class="arch-ar" dir="rtl" lang="ar">الأرقام الصغيرة هي مكان كل Bit، والعد بيبدأ من صفر.</p>
      </figure>`;
    }
    if (figure === 'codes') {
      return `<details class="arch-opcodes"><summary lang="en" dir="ltr">IAS Instruction Set · 21 opcodes</summary>
        <div role="region" tabindex="0" dir="ltr" lang="en" aria-label="IAS instruction set">
          <table><thead><tr><th>Hex</th><th>Binary</th><th>Instruction</th><th>Effect</th></tr></thead>
          <tbody>${topic.opcodes.map(([code, name, description]) => `<tr>
            <td>${code}</td><td>${Number.parseInt(code, 16).toString(2).padStart(8, '0')}</td>
            <td>${esc(name)}</td><td>${esc(description)}</td>
          </tr>`).join('')}</tbody></table>
        </div></details>`;
    }
    const system = figure === 'system';
    const parts = system ? ['CPU', 'Main memory', 'I/O'] : ['Control unit', 'Registers', 'ALU'];
    return `<figure class="arch-parts-diagram" lang="en" dir="ltr">
      <figcaption>${system ? 'Computer' : 'Processor'} · ${system ? 'system level' : 'inside the CPU'}</figcaption>
      <div>${parts.map(name => `<span>${name}</span>`).join('')}</div>
      <strong>${system ? 'System interconnection' : 'CPU interconnection'}</strong>
      <p class="arch-ar" dir="rtl" lang="ar">${system ? 'تلات أجزاء، والربط بينهم هو الجزء الرابع.' : 'تلات وحدات، والربط بينهم هو الجزء الرابع.'}</p>
    </figure>`;
  }

  // The figure of the book that belongs to a term.
  const sourceByTerm = {
  "8086 and other organizations": "14.3",
  "Fetch data flow": "14.6",
  "Indirect data flow": "14.7",
  "Interrupt data flow": "14.8",
  "Structural hazard": "14.15",
  "Data hazard": "14.16",
  "The memory hierarchy": "4.1",
  "Words and blocks": "4.3",
  "Set-associative mapping": "4.13",
  "Packaging, chip select and expansion": "5.4",
  "Execute and instruction-cycle state": "20.3",
  "A cache hit and a miss": "4.2",
  "Bus ownership and cycle stealing": "7.14",
  "Intel 8237A fly-by example": "7.15"
};

  /* Every group of terms answers one question. The badge says where the question was asked:
   *   {title, titleAr, asks: [ids], also: [ids], hint, rows: [[name, nameAr, meaning, answer]], terms: [names], table: true}
   * asks shows the wording of the question; also only names the other papers that asked the same thing;
   * table puts the reference table of the topic under this question.
   */
  function questionById(id, questions) {
    return questions.get(id) || Object.values(window.ARCH_PAST_EXAMS || {}).flatMap(pack => pack.questions).find(q => q.id === id);
  }

  function badge(q) {
    if (q.examId === 'mid-2026') return `<span class="rd-badge rd-badge-exam">ميد 2026 · <bdi dir="ltr">${esc(q.num)}</bdi></span>`;
    if (q.examId === 'final-dec-2025') return `<span class="rd-badge rd-badge-exam">فاينل ديسمبر 2025 · <bdi dir="ltr">${esc(q.num)}</bdi></span>`;
    if (chapterNumber === '10') return `<span class="rd-badge">سؤال الدكتور <bdi dir="ltr">${/^\d+\.\d+$/.test(q.num) ? esc(q.num) : ''}</bdi></span>`;
    return `<span class="rd-badge">شيت الدكتور <bdi dir="ltr">${esc(q.num)}</bdi></span>`;
  }

  function askedBy(entry, questions) {
    const asked = (entry.asks || []).map(id => questionById(id, questions)).filter(Boolean);
    const also = (entry.also || []).map(id => questionById(id, questions)).filter(Boolean);
    if (!asked.length && !entry.hint) return '';
    return `<div class="rd-asked">${asked.map((q, index) => `<p class="rd-asked-line">${badge(q)}${index ? '' : also.map(badge).join('')}
        <bdi class="rd-asked-text" lang="en" dir="ltr">${esc(q.q)}</bdi></p>`).join('')}
      ${entry.hint ? `<p class="rd-asked-hint arch-ar" lang="ar" dir="rtl"><b>المطلوب:</b> ${format(entry.hint)}</p>` : ''}</div>`;
  }

  const examAnswer = (value, keys) => `<div class="arch-def rd-definition" dir="ltr" lang="en">${englishParagraphs(value, keys)}</div>`;

  function comparison(rows) {
    return `<div class="rd-comparison-list">${rows.map(([name, translation, meaning, answer]) => `<section class="rd-compare-item">
      <h5>${headingPair(name, translation)}</h5>
      <div class="rd-meaning arch-ar" dir="rtl" lang="ar">${arabicParagraphs(meaning)}</div>
      ${examAnswer(answer)}</section>`).join('')}</div>`;
  }

  function termCards(entries, topic) {
    const cards = entries.map(entry => {
      const drawing = figureGroup(entry.sourceFigure || sourceByTerm[entry.term], entry.ar, entry.en) + inlineDiagram(entry.figure, topic);
      return {entry, drawing, isWide: Boolean(entry.rows || entry.math || drawing)};
    });
    // Cards stand in pairs, or in threes when the group has exactly three. The last of an odd number takes the whole row.
    const small = cards.filter(card => !card.isWide);
    const inThrees = small.length === 3 && cards.length === 3;
    if (small.length % 2 && !inThrees) small.at(-1).isWide = true;
    return `<div class="arch-terms-grid${inThrees ? ' rd-three' : ''}">${cards.map(({entry, drawing, isWide}) => `
      <section class="arch-term-card rd-term${isWide ? ' rd-wide' : ''}">
        <h4>${headingPair(entry.term, entry.titleAr)}</h4>
        <div class="${entry.rows ? 'rd-connection' : 'rd-meaning'} arch-ar" dir="rtl" lang="ar">${arabicParagraphs(entry.ar)}</div>
        ${entry.rows ? comparison(entry.rows) : examAnswer(entry.en, entry.keys)}
        ${entry.math ? window.COAWorkbook.equation(entry.math) : ''}${drawing}
      </section>`).join('')}</div>`;
  }

  function definitions(topic, questions) {
    const terms = new Map(topic.terms.map(entry => [entry.term, entry]));
    return topic.groups.map(group => `<section class="rd-term-section">
      <h3 class="rd-group-name">${headingPair(group.title, group.titleAr)}</h3>
      ${askedBy(group, questions)}
      ${group.rows ? comparison(group.rows) : ''}
      ${group.table ? studyTable(topic.referenceTable) : ''}
      ${group.terms?.length ? termCards(group.terms.map(name => terms.get(name)), topic) : ''}
    </section>`).join('');
  }

  // Short questions of past papers, each with its answer and the reason in one line.
  function paperQuestions(topic, questions) {
    const items = (topic.exam || []).map(entry => ({...entry, q: questionById(entry.id, questions)})).filter(({q}) => q);
    if (!items.length) return '';
    return `<section class="rd-papers" aria-labelledby="${esc(topic.id)}-papers">
      <h3 class="rd-group-name" id="${esc(topic.id)}-papers">جت في الامتحان كده</h3>
      ${items.map(({q, why}) => `<article class="rd-paper-item">
        <p class="rd-asked-line">${badge(q)}<bdi class="rd-asked-text" lang="en" dir="ltr">${esc(q.q)}</bdi></p>
        <ol class="rd-paper-options" type="A" lang="en" dir="ltr">${q.options.map((option, index) => `<li${index === q.correct ? ' class="rd-paper-right"' : ''}>${esc(option)}${index === q.correct ? ' <b>✓</b>' : ''}</li>`).join('')}</ol>
        <p class="rd-paper-why arch-ar" lang="ar" dir="rtl"><b>ليه؟</b> ${format(why)}</p></article>`).join('')}
    </section>`;
  }

  function examWalk(topic, questions) {
    const walk = topic.walk;
    const q = questions.get(walk.ref);
    if (!q) return '';
    const answer = q.options ? q.options[q.correct] : q.modelAnswerEn.join('\n');
    return `<section class="arch-walk" id="${topic.id}-exam">
      <div class="arch-walk-top"><h3>تفهم صيغة السؤال إزاي؟</h3><small dir="ltr" lang="en">${esc(q.source)} · ${esc(questionNumber(q))}</small></div>
      <div class="arch-ar arch-walk-lead">${arabicParagraphs(topic.examFocus)}</div>
      <div class="arch-walk-prompt" dir="ltr" lang="en">${highlight(q.q, [walk.cue])}</div>
      <div class="arch-walk-reason arch-ar" dir="rtl" lang="ar">${format(walk.reason)}</div>
      <div class="arch-walk-answer" lang="en" dir="ltr"><b>Answer</b>${englishParagraphs(answer)}</div>
      <details class="arch-contrast">
        <summary dir="rtl" lang="ar">طب لو صيغة السؤال اتغيّرت؟</summary>
        <div><p dir="ltr" lang="en">${esc(walk.contrast)}</p>
          <p class="arch-ar" dir="rtl" lang="ar">${format(walk.tip)}</p>
          <p dir="ltr" lang="en"><strong>${esc(walk.contrastResult)}</strong></p></div>
      </details>
    </section>`;
  }

  function recallHtml(topic) {
    return `<section class="arch-recall" id="${topic.id}-recall">
      <h3 class="arch-recall-head">سمّع لنفسك</h3>
      <div class="arch-memory-tabs" role="tablist" dir="ltr" lang="en" aria-label="Choose a definition">
        ${topic.memory.map((card, i) => `<button type="button" role="tab" data-term="${i}" id="${topic.id}-term-${i}"
          aria-controls="${topic.id}-memory-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(card.label)}</button>`).join('')}
      </div>
      ${topic.memory.map((card, i) => `<div class="rr-memory-row" role="tabpanel" id="${topic.id}-memory-${i}"
        aria-labelledby="${topic.id}-term-${i}" data-recall-card="${i}" tabindex="0" ${i === 0 ? '' : 'hidden'}>
        <div class="arch-memory-hints">
          <div class="arch-ar" dir="rtl" lang="ar">${arabicParagraphs(card.how)}</div>
          ${card.cues.length > 1 ? `<ol dir="ltr" lang="en" class="arch-cues">${card.cues.map(c => `<li>${esc(c)}</li>`).join('')}</ol>` : ''}
        </div>
        <div class="arch-write" hidden>
          <label for="${topic.id}-draft-${i}">اكتب اللي فاكره بالإنجليزي من غير ما تبص.</label>
          <textarea rows="3" lang="en" dir="ltr" id="${topic.id}-draft-${i}" placeholder="${esc(card.label)}…" autocomplete="off"></textarea>
        </div>
        <div class="arch-memory-solution" dir="ltr" lang="en">${englishParagraphs(card.answer)}</div>
        <p class="arch-compare-note arch-ar" dir="rtl" hidden>قارن المعنى والكلمات الأساسية. مش لازم جملتك تبقى بنفس الترتيب، المهم ما ينقصهاش جزء من التعريف.</p>
        <div class="arch-actions">
          <button class="arch-primary" type="button" data-memory="cover">غطّي الإجابة وسمّع</button>
          <button type="button" data-memory="hint" hidden>فكّرني بالكلمات</button>
          <button class="arch-primary" type="button" data-memory="compare" hidden>قارن بالإجابة</button>
        </div>
      </div>`).join('')}
    </section>`;
  }

  function selectDefinition(button) {
    const box = button.closest('.arch-recall');
    for (const tab of box.querySelectorAll('[data-term]')) {
      const selected = tab === button;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    for (const panel of box.querySelectorAll('[data-recall-card]')) {
      panel.hidden = panel.dataset.recallCard !== button.dataset.term;
    }
  }

  function recallKey(event) {
    const tab = event.target.closest('[role="tab"][data-term]');
    if (!tab || event.altKey || event.ctrlKey || event.metaKey) return;
    const tabs = [...tab.closest('[role="tablist"]').querySelectorAll('[data-term]')];
    const i = tabs.indexOf(tab);
    // The English labels are presented in a left-to-right tab list.
    const to = {ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1};
    if (!Object.hasOwn(to, event.key)) return;
    event.preventDefault();
    const next = tabs[(to[event.key] + tabs.length) % tabs.length];
    selectDefinition(next);
    next.focus({preventScroll: true});
  }

  function recallClick(event) {
    const choose = event.target.closest('[data-term]');
    const toggle = event.target.closest('[data-memory]');
    if (choose) return selectDefinition(choose);
    if (!toggle) return;
    const panel = toggle.closest('[data-recall-card]');
    const show = (selector, yes) => { panel.querySelector(selector).hidden = !yes; };
    const mode = toggle.dataset.memory;
    const isHidden = mode === 'cover';
    if (mode === 'hint') {
      show('.arch-memory-hints', true);
      toggle.hidden = true;
      panel.querySelector('textarea').focus({preventScroll: true});
      return;
    }
    show('.arch-memory-hints', !isHidden);
    show('.arch-memory-solution', !isHidden);
    show('.arch-compare-note', !isHidden);
    show('.arch-write', true);
    show('[data-memory="hint"]', isHidden);
    show('[data-memory="cover"]', !isHidden);
    show('[data-memory="compare"]', isHidden);
    if (isHidden) {
      const field = panel.querySelector('textarea');
      field.value = '';
      field.focus({preventScroll: true});
    } else {
      panel.querySelector('[data-memory="cover"]').textContent = 'سمّع تاني';
    }
    if (!isHidden) panel.querySelector('[data-memory="cover"]').focus({preventScroll: true});
    panel.scrollIntoView({block: 'start', behavior: 'instant'});
  }

  function studyTable(table) {
    return `<div class="rr-result-table" tabindex="0" role="region" aria-label="${esc(table.title)}" lang="en" dir="ltr">
      <table><caption>${headingPair(table.title, table.titleAr)}</caption><thead><tr>${table.headers.map(title => `<th scope="col">${esc(title)}</th>`).join('')}</tr></thead>
      <tbody>${table.rows.map((row, n) => `<tr>${row.map((value, index) => {
        if (!index) return `<th scope="row">${esc(value)}</th>`;
        const gloss = index === row.length - 1 && table.notesAr?.[n];
        return `<td>${esc(value)}${gloss ? `<small class="rr-cell-note arch-ar" lang="ar" dir="rtl">${esc(gloss)}</small>` : ''}</td>`;
      }).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function workedCases(cases, shown) {
    return `<div class="rr-problems" id="worked-index"><header class="ws-local-header"><h3>المسائل محلولة خطوة خطوة</h3><a href="../../subject.html?id=computer-architecture&amp;tab=problems#wb-ch-${esc(chapterNumber)}">مسائل المادة</a></header>${window.COAWorkbook.inChapter(cases, Number(chapterNumber), [shown])}</div>`;
  }

  function topicIdea(topic, lesson) {
    const inEnglish = lesson.recap[lesson.topics.indexOf(topic)]?.[2] || topic.memory[0]?.answer || '';
    const headingId = `${topic.id}-idea-heading`;
    return `<section class="rr-idea-card" aria-labelledby="${esc(headingId)}">
      <h3 class="rr-opening-question arch-ar" id="${esc(headingId)}" lang="ar" dir="rtl">${format(topic.openingQuestion)}</h3>
      <div class="arch-intro arch-ar">${arabicParagraphs(topic.intro)}</div>
      ${inEnglish ? `<div class="rr-idea-en" dir="ltr" lang="en">${englishParagraphs(inEnglish)}</div>` : ''}
    </section>`;
  }

  function topicHtml(topic, lesson, questions) {
    const place = lesson.topics.indexOf(topic);
    const previous = lesson.topics[place - 1];
    const bridge = previous && topic.bridge ? `
      <aside class="arch-bridge arch-ar" dir="rtl" lang="ar">
        <p>${format(topic.bridge)} <a href="#${previous.id}">ارجع للجزء اللي فات ↑</a></p>
      </aside>` : '';
    return `<section id="${topic.id}" class="arch-unit">
      ${sectionTitle(`جزء ${place + 1} من ${lesson.topics.length}`, topic.section, topic.enTitle, topic.titleAr)}
      ${bridge}
      <div class="arch-lead" dir="rtl" lang="ar">
        ${topicIdea(topic, lesson)}
        ${figureGroup(topic.leadFigure, topic.intro)}
        <div class="rd-more arch-ar"><h3>${format(topic.subheadingAr)}</h3>${arabicParagraphs(topic.idea)}</div>
        ${relatedFigures(topic.idea)}
      </div>
      ${topic.groups.length ? definitions(topic, questions) : ''}
      ${topic.referenceTable && !topic.groups.some(group => group.table) ? studyTable(topic.referenceTable) : ''}
      ${detailRun(topic, lesson)}
      ${topic.cases ? workedCases(topic.cases, topic.leadFigure) : ''}
      ${paperQuestions(topic, questions)}
      <div class="arch-takeaway arch-ar" dir="rtl" lang="ar"><strong>الخلاصة</strong>${arabicParagraphs(topic.takeaway)}</div>
      <details class="arch-depth-group rr-references">
        <summary><span class="rr-ref-ar arch-ar" lang="ar" dir="rtl">تفاصيل زيادة من السلايدات والكتاب</span>
          <bdi lang="en" dir="ltr">Source Notes</bdi></summary>
        ${topic.deeper.map(group => sourceNotes(group, lesson)).join('')}
      </details>
      ${topicPractice(topic, questions)}
      ${recallHtml(topic)}
      ${nextTopic(lesson, topic)}
    </section>`;
  }

  function chapterQuiz(lesson, questions) {
    const groups = lesson.topics.filter(topic => topic.practice.some(id => questions.has(id)));
    const ids = new Set(groups.flatMap(topic => topic.practice).filter(id => questions.has(id)));
    return `<section class="rr-quiz-end" id="chapter-quiz" aria-labelledby="chapter-quiz-heading">
      <div class="rr-end-heading">
        <h2 id="chapter-quiz-heading">كويز الفصل</h2><p>أسئلة كل الأجزاء في مكان واحد. اختار الجزء وحل سؤال سؤال، واللي حليته تحت الشرح هتلاقيه محلول هنا.</p></div>
      <div class="rr-end-selector"><label for="rr-end-picker">اختار الجزء</label>
        <select id="rr-end-picker" dir="ltr" lang="en">${groups.map(t => `<option value="${esc(t.id)}">${esc(t.title)} (${t.practice.filter(id => questions.has(id)).length})</option>`).join('')}</select>
        <a href="quiz.html?chapter=${esc(chapterNumber)}&amp;set=all">بنك الفصل كامل · ${ids.size} سؤال ↗</a></div>
      ${groups.map((topic,i) => `<div class="rr-end-group" data-end-topic="${esc(topic.id)}" ${i ? 'hidden' : ''}>
        ${questionsHtml(topic,questions)}
        <details class="rr-end-hint"><summary>إزاي تقرا صيغة السؤال؟</summary>${examWalk(topic,questions)}</details>
        ${examReferences(topic)}</div>`).join('')}
    </section>`;
  }

  function enableEndQuiz(root) {
    const picker = root.querySelector('#rr-end-picker');
    const panels = [...root.querySelectorAll('[data-end-topic]')];
    function select(topic) {
      if (!panels.some(panel => panel.dataset.endTopic === topic)) return;
      for (const panel of panels) panel.hidden = panel.dataset.endTopic !== topic;
      picker.value = topic;
    }
    picker.addEventListener('change', () => {
      select(picker.value);
      try { window.history.replaceState(window.history.state,'',`#${picker.value}-questions`); } catch { /* file navigation remains usable */ }
    });
    return node => {
      const panel = node?.closest('[data-end-topic]');
      if (!panel) return;
      select(panel.dataset.endTopic);
      const hint = node.closest('.rr-end-hint');
      if (hint) hint.open = true;
    };
  }

  function recapHtml(lesson) {
    return `<section class="arch-unit arch-recap" id="recap">
      ${sectionTitle('آخر الفصل', lesson.scope || '1.8', `Chapter ${lesson.chapterId || 1} Summary`, 'خلاصة الفصل')}
      <p class="arch-recap-lead arch-ar" dir="rtl" lang="ar">اقرا العنوان وجرّب تفتكر الكلام لوحدك قبل ما تبص تحته. لو نسيت، اضغط على العنوان ترجع لشرحه.</p>
      <dl>${lesson.recap.map(([name, ar, en], index) => {
        const topic = lesson.topics[index];
        return `<div class="arch-revision-item">
          <dt><a href="#${topic.id}">${headingPair(name, topic.titleAr)}</a></dt>
          <dd><div class="arch-ar arch-recap-ar" dir="rtl" lang="ar">${arabicParagraphs(ar)}</div>
            <div dir="ltr" lang="en" class="arch-en-notes">${englishParagraphs(en)}</div>
            <p class="arch-prompt arch-ar" dir="rtl" lang="ar"><b>في السؤال:</b> ${format(topic.examTip)}</p>
            <a class="arch-recall-jump" href="#${topic.id}-recall">سمّع الجزء ده</a>
            <a class="rr-quiz-return" href="#${esc(topic.id)}-questions">حل أسئلته</a>
          </dd></div>`;
      }).join('')}</dl>
      <div class="arch-actions">
        <a class="arch-primary" href="#chapter-quiz">كمّل لكويز الفصل ↓</a>
        <a href="summary.html?lecture=${lesson.id}">الملخص والمقارنات</a>
        <a class="arch-primary" href="quiz.html?chapter=${chapterNumber}&amp;set=doctor">أسئلة الدكتور</a>
        <button type="button" data-print-recap>طباعة الخلاصة</button>
      </div>
    </section>`;
  }

  function sources(lesson) {
    if (lesson.bookOnly) return `<a href="../../${esc(lesson.bookPath)}" target="_blank" rel="noopener">${glyph('book')}جزء الكتاب المقرر ↗</a>`;
    return `<a href="../../${esc(lesson.pdfPath)}" target="_blank" rel="noopener">${glyph('source')}سلايدات الدكتور ↗</a>
      <a href="../../${esc(lesson.bookPath)}" target="_blank" rel="noopener">${glyph('book')}الفصل من الكتاب ↗</a>`;
  }

  function navigation(lesson) {
    const links = [...lesson.topics, {id: 'recap', title: 'Chapter Summary', titleAr: 'خلاصة الفصل'},
      {id: 'chapter-quiz', title: 'Chapter Quiz', titleAr: 'كويز الفصل'}];
    return `<aside class="rr-rail" aria-label="فهرس الفصل">
      <div class="rr-rail-head"><strong>فهرس الفصل</strong><small lang="en" dir="ltr">Chapter ${esc(lesson.chapterId || 1)}</small></div>
      <nav class="arch-contents" aria-label="موضوعات الفصل">
        ${links.map((topic, i) => `<a data-reader-topic href="#${topic.id}" ${topic.titleAr ? `title="${esc(topic.titleAr)}"` : ''}><b aria-hidden="true">${topic.id === 'chapter-quiz' ? '؟' : topic.id === 'recap' ? '✓' : i + 1}</b><bdi lang="en" dir="ltr">${esc(topic.title)}</bdi></a>`).join('')}
      </nav>
      <label class="rr-mobile-picker">
        ${glyph('map')}<span class="sr-only">انتقل لموضوع في الفصل</span>
        <select id="reader-topic" dir="ltr" lang="en">
          ${links.map((topic, i) => `<option value="${topic.id}">${i >= lesson.topics.length ? '' : `${pad(i + 1)} · `}${esc(topic.title)}</option>`).join('')}
        </select>
      </label>
      <div class="rr-reading-state"><div class="rr-leds" aria-hidden="true">
        ${links.map(() => '<i></i>').join('')}</div><small id="reader-position" dir="rtl"></small></div>
      <div class="arch-originals" lang="ar" dir="rtl">${sources(lesson)}</div>
      <details class="rr-mobile-sources">
        <summary title="ملفات الدكتور" aria-label="ملفات الدكتور">${glyph('source')}</summary>
        <div class="rr-source-popup">${sources(lesson)}</div>
      </details>
    </aside>`;
  }

  function renderLesson(config, lesson, params) {
    chapterNumber = lesson.chapterId || '1';
    const root = document.getElementById('arch-reader-root');
    const items = window.ARCH_CHAPTER_QUIZZES?.[lesson.chapterId || '1']?.questions || [];
    const indexed = new Set(lesson.topics.flatMap(topic => topic.practice));
    const remaining = items.filter(q => !indexed.has(q.id));
    lesson = {...lesson, topics: lesson.topics.map(topic => ({...topic,
      practice: [...topic.practice, ...remaining.filter(q => q.topicId === topic.id).map(q => q.id)]
    }))};
    const questions = new Map(items.map(q => [q.id, q]));
    const courseHeading = `Chapter ${chapterNumber} · ${lesson.subtitle}`;
    page.showTitle(courseHeading, `${courseHeading} | Kernal`);
    if (lesson.overview) document.body.classList.add('arch-guided');
    page.initFontSize({key: 'sem2_arch_slide_font_scale', min: 0.88, max: 1.24, step: 0.06});
    root.innerHTML = `
      ${chapterCover(lesson)}
      ${chapterIntro(lesson)}${chapterVideos(lesson)}
      <div class="arch-layout">${navigation(lesson)}
        <article class="arch-body">
          ${lesson.topics.map(topic => topicHtml(topic, lesson, questions)).join('')}
          ${recapHtml(lesson)}
          ${chapterQuiz(lesson, questions)}
        </article>
      </div>`;
    // Re-use the original links and language control; keep the same listeners, preferences and URLs.
    const revealEndGroup = enableEndQuiz(root);
    const nav = document.querySelector('#arch-navigation .arch-nav');
    const language = nav.querySelector('[data-english]');
    document.getElementById('reader-language').append(language);
    document.getElementById('reader-links').append(nav);
    root.addEventListener('click', event => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const target = document.getElementById(anchor.hash.slice(1));
      revealEndGroup(target);
      if (target?.matches('details.rr-problem-menu')) target.open = true;
    });
    enableFigureViewer(root);
    startTopicQuizzes(root, lesson, questions);
    root.addEventListener('click', recallClick);
    root.addEventListener('keydown', recallKey);
    page.icons(document);
    const bar = document.querySelector('.cg-topbar');
    const rail = root.querySelector('.rr-rail');
    const mobile = window.matchMedia('(max-width: 900px)');
    const measure = () => {
      document.body.style.setProperty('--arch-bar', `${bar.offsetHeight}px`);
      document.body.style.setProperty('--rr-rail-height', `${mobile.matches ? rail.offsetHeight : 0}px`);
    };
    const resize = new ResizeObserver(measure);
    resize.observe(bar);
    resize.observe(rail);
    measure();
    const recorder = window.PortalStudyRecorder.forPage(config.courseId, `${config.path}?lecture=${lesson.id}`);
    recorder?.open('standalone-study');
    const units = [...root.querySelectorAll('.arch-body > .arch-unit, .arch-body > .rr-quiz-end')];
    const links = [...root.querySelectorAll('.arch-contents > a')];
    const completed = page.readJson(`sem2_arch_ch${lesson.chapterId || '1'}_mastery_v1`, {}).laws;
    const visited = new Set(Array.isArray(completed) ? completed : []);
    const progress = document.getElementById('cg-progress-fill');
    const picker = document.getElementById('reader-topic');
    const files = rail.querySelector('.rr-mobile-sources');
    document.addEventListener('click', event => {
      if (files.open && !files.contains(event.target)) files.open = false;
    });
    files.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !files.open) return;
      files.open = false;
      files.querySelector('summary').focus();
    });
    const position = document.getElementById('reader-position');
    const indicators = [...rail.querySelectorAll('.rr-leds i')];
    picker.addEventListener('change', () => {
      if (window.location.hash === `#${picker.value}`) return jumpToTarget();
      window.location.hash = picker.value;
    });
    let current = -1;
    function update() {
      const track = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.style.width = `${Math.min(100, (window.scrollY / track) * 100)}%`;
      const index = Math.max(0, units.findLastIndex(unit => unit.getBoundingClientRect().top < window.innerHeight * 0.42));
      if (index === current) return;
      current = index;
      picker.value = units[index].id;
      position.innerHTML = units[index].id === 'chapter-quiz' ? '<bdi>كويز الفصل</bdi>' : units[index].id === 'recap' ? '<bdi>الخلاصة</bdi>' : `إنت في الجزء <bdi dir="ltr">${index + 1} / ${lesson.topics.length}</bdi>`;
      links.forEach((link, i) => {
        if (i === index) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
        indicators[i].classList.toggle('rr-here', i === index);
        indicators[i].classList.toggle('rr-read', visited.has(i) || i === index);
      });
      if (!visited.has(index)) {
        visited.add(index);
        page.writeJson(`sem2_arch_ch${lesson.chapterId || '1'}_mastery_v1`, {laws: [...visited]});
        if (units.slice(0, lesson.topics.length + 1).every((_, i) => visited.has(i))) recorder?.complete();
      }
    }
    const scrollToPart = node => node?.scrollIntoView({block: 'start', behavior: 'instant'});
    function jumpToTarget() {
      const anchor = document.getElementById(window.location.hash.slice(1));
      if (anchor && root.contains(anchor)) {
        revealEndGroup(anchor);
        return scrollToPart(anchor);
      }
      const number = Number(params.get('focus') || params.get('slide'));
      const ref = lesson.slides.find(note => note.num === number);
      if (!ref) return;
      const topic = document.getElementById(ref.topicId);
      if (params.has('detail')) {
        const target = topic.querySelector(`[data-source-note="${number}"]`);
        if (target) {
          topic.querySelector('.arch-depth-group').open = true;
          target.closest('details').open = true;
          return scrollToPart(target);
        }
      }
      scrollToPart(topic);
    }
    let scheduled = false;
    function queueUpdate() {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(() => {
        scheduled = false;
        update();
      });
    }
    window.addEventListener('scroll', queueUpdate, {passive: true});
    window.addEventListener('resize', queueUpdate);
    root.addEventListener('toggle', queueUpdate, true);
    window.addEventListener('hashchange', jumpToTarget);
    document.fonts.ready.then(() => {
      jumpToTarget();
      update();
    });
    document.getElementById('arch-print').addEventListener('click', () => window.print());
    root.querySelector('[data-print-recap]').addEventListener('click', () => {
      document.body.classList.add('arch-print-recap');
      page.printPage(() => document.body.classList.remove('arch-print-recap'));
    });
  }

  window.KernalStudy.startLesson({
    courseId: 'computer-architecture', path: 'study/arch/lesson.html', lectures: ['1','2','3','4','5','8','6','7'],
    dataFor: id => [...(id === '1' ? ['data/lec-1.js','data/quizzes.js'] : id === '2' ? ['data/lec-2.js'] : id === '8' ? ['data/lec-8.js'] : ['data/assigned-chapters.js']), 'data/question-supplement.js','data/scoped-practice.js', 'data/past-exams.js'],
    lessonFor: id => { window.COAQuestionSupplement?.mount(); window.COAExternalPractice?.mount(); return window.ARCH_SLIDE_LESSONS?.[id]; }, renderLesson
  });
})();
