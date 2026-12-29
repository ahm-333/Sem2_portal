/* Shows one unit of the Operating Systems course: explanation, drawings, questions, slides, sources and terms. */
(function () {
  'use strict';

  const lesson = window.OSPilotLesson;
  const unit = window.OSSelectedUnit;
  const byId = id => document.getElementById(id);
  const isArabic = text => /[\u0600-\u06ff]/.test(text);
  const slideName = number => `slide-${String(number).padStart(2, '0')}.png`;

  // The titles written on the slides of the first unit; the other units name their chapter.
  const FIRST_UNIT_SLIDES = {
    4: 'Four components of a computer system',
    5: 'Computer system structure',
    6: 'What is an operating system?',
    7: 'What operating systems do',
    8: 'Operating system definition'
  };

  function create(tag, attributes = {}, text) {
    const element = document.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  // English terms keep their own direction inside an Arabic sentence. The text is never read as HTML.
  function paragraph(text, className) {
    const element = create('p', className ? {class: className} : {});
    for (const part of String(text).split(/([A-Za-z][A-Za-z0-9]*(?:[ /.-][A-Za-z0-9]+)*)/g)) {
      element.append(/^[A-Za-z]/.test(part) ? create('bdi', {lang: 'en', dir: 'ltr'}, part) : part);
    }
    return element;
  }

  // Only for the explanations in this folder, which are written with tags.
  function markedParagraph(html) {
    const element = create('p');
    element.innerHTML = html;
    return element;
  }

  // Where the lecture says it: a slide further down the page, or an older sheet on Drive.
  function sourceLinks(references) {
    const row = create('div', {class: 'source-anchors'});
    row.append(create('span', {}, 'من المصدر:'));
    for (const {sourceId, slides, item} of references) {
      if (/^current-ch\d$/.test(sourceId) && Array.isArray(slides)) {
        for (const number of slides) row.append(create('a', {href: `#source-${number}`}, `سلايد ${number}`));
      } else {
        const {url} = lesson.sources.find(source => source.id === sourceId);
        row.append(create('a', {href: url, target: '_blank', rel: 'noopener'}, `الورقة الأصلية · سؤال ${item}`));
      }
    }
    return row;
  }

  /* Explanation */

  function termList(terms) {
    const list = create('dl', {class: 'term-grid'});
    for (const {term, text} of terms) {
      const name = create('dt');
      name.append(create('bdi', {lang: 'en'}, term));
      const entry = create('div');
      entry.append(name, create('dd', {}, text));
      list.append(entry);
    }
    return list;
  }

  function roleList(roles) {
    const row = create('div', {class: 'role-purposes'});
    for (const {term, title, text} of roles) {
      const name = create('h3');
      name.append(create('bdi', {lang: 'en'}, term), title);
      const entry = create('div', {class: 'role-purpose'});
      entry.append(name, paragraph(text));
      row.append(entry);
    }
    return row;
  }

  // Who does what inside the computer; pressing a role explains it.
  function roleMap({id, actors, arrowMeaning, boundary}) {
    const stack = create('div', {class: 'role-stack'});
    const detail = paragraph(actors[0].detail, 'role-detail');
    detail.id = 'role-detail';
    detail.setAttribute('role', 'status');
    actors.forEach((actor, index) => {
      const button = create('button', {
        type: 'button',
        lang: 'en',
        dir: 'ltr',
        'aria-pressed': String(index === 0),
        'aria-controls': 'role-detail'
      }, actor.label);
      button.addEventListener('click', () => {
        for (const other of stack.querySelectorAll('button')) other.setAttribute('aria-pressed', String(other === button));
        detail.textContent = actor.detail;
      });
      const role = create('div', {class: 'role-node'});
      role.append(button, create('span', {class: 'role-number', 'aria-hidden': 'true'}, String(index + 1)), paragraph(actor.example));
      if (index) stack.append(create('div', {class: 'role-arrow', 'aria-hidden': 'true'}, '↓'));
      stack.append(role);
    });
    const figure = create('figure', {class: 'role-figure', id});
    figure.append(
      create('figcaption', {}, 'مين بيعمل إيه؟'),
      paragraph('اضغط على أي دور لو عايز توضيح أكتر.', 'figure-note'),
      stack,
      detail,
      paragraph(arrowMeaning, 'figure-note'),
      paragraph(boundary, 'figure-note')
    );
    return figure;
  }

  function story({title, steps, limit}) {
    const list = create('ol');
    for (const step of steps) {
      const entry = create('li');
      entry.append(create('h4', {lang: 'en', dir: 'ltr'}, step.title), paragraph(step.text));
      list.append(entry);
    }
    const box = create('div', {class: 'story'});
    box.append(create('h3', {}, title), list, paragraph(limit, 'figure-note'));
    return box;
  }

  function conceptSection(concept) {
    const section = create('section', {id: concept.id, class: 'lesson-section', 'aria-labelledby': `${concept.id}-title`});
    section.append(
      paragraph(concept.eyebrow, 'eyebrow'),
      create('h2', {id: `${concept.id}-title`, lang: 'en', dir: 'ltr'}, concept.title)
    );
    if (concept.summary) section.append(create('p', {class: 'concept-summary', lang: 'en', dir: 'ltr'}, concept.summary));
    section.append(...concept.paragraphs.map(markedParagraph));
    if (concept.terms) section.append(termList(concept.terms));
    if (concept.roles) section.append(roleList(concept.roles));
    if (concept.comparison) section.append(paragraph(concept.comparison, 'notice'));
    if (concept.clarification) section.append(paragraph(concept.clarification, 'notice'));
    if (concept.clarificationSource) {
      const {url, title} = concept.clarificationSource;
      section.append(create('a', {class: 'text-link small', href: url, target: '_blank', rel: 'noopener'}, title));
    }
    section.append(sourceLinks(concept.sourceRefs));
    if (concept.id === 'roles' && lesson.diagram && lesson.scenario) section.append(roleMap(lesson.diagram), story(lesson.scenario));
    for (const visual of lesson.visualizations || []) {
      if (visual.conceptId === concept.id) section.append(window.OSVisuals.render(visual), sourceLinks(visual.sourceRefs));
    }
    section.append(...lesson.questions.filter(question => question.placement === concept.id).map(questionCard));
    return section;
  }

  /* Questions */

  const answers = new Map();

  function updateScore() {
    const right = [...answers.values()].filter(Boolean).length;
    byId('session-score').textContent = `جاوبت ${right} صح من ${answers.size} سؤال راجعتهم. الدرس فيه ${lesson.questions.length} أسئلة.`;
  }

  // "True · صح" is written in both languages.
  function optionText({text}, type) {
    const element = create('span', {lang: 'en', dir: 'ltr'});
    if (type === 'true-false') {
      const [english, arabic] = text.split(' · ');
      element.append(create('bdi', {lang: 'en'}, english), ' · ', create('bdi', {lang: 'ar'}, arabic));
    } else {
      element.textContent = text;
    }
    return element;
  }

  function originalQuestion({originalPrompt, originalOptions = [], note}) {
    const box = create('div', {class: 'original-reference'});
    for (const text of [originalPrompt, ...originalOptions]) box.append(create('p', {lang: 'en', dir: 'ltr'}, text));
    box.append(paragraph(note, 'small'));
    return box;
  }

  function questionLabels({type, provenance}) {
    const origins = {original: 'من الورقة القديمة · نص أصلي', adapted: 'مقتبس من سؤال قديم'};
    const row = create('div', {class: 'question-meta'});
    row.append(
      create('span', {}, type === 'mcq' ? 'اختيار من متعدد' : 'صح أو غلط'),
      create('span', {class: 'provenance-label'}, origins[provenance.kind] || 'سؤال تدريبي جديد')
    );
    return row;
  }

  function questionOrigin({provenance}) {
    const details = create('details');
    details.append(
      create('summary', {}, 'أصل السؤال ونوع الإجابة'),
      originalQuestion(lesson.historicalItems.find(item => item.id === provenance.originalId))
    );
    if (provenance.changes) details.append(paragraph(provenance.changes));
    return details;
  }

  function verdict(question, chosen) {
    const isRight = chosen === question.correctOptionId;
    const parts = [create('strong', {}, isRight ? 'إجابة صحيحة' : 'إجابة محتاجة تصحيح'), paragraph(question.feedback[chosen])];
    if (!isRight) {
      const right = question.options.find(option => option.id === question.correctOptionId);
      const answer = paragraph('الإجابة الصحيحة: ');
      answer.append(optionText(right, question.type));
      parts.push(answer, paragraph(question.feedback[right.id]));
    }
    return parts;
  }

  function questionCard(question) {
    const options = create('fieldset');
    options.append(create('legend', {lang: 'en', dir: 'ltr'}, question.prompt));
    for (const option of question.options) {
      const label = create('label');
      label.append(
        create('input', {type: 'radio', name: question.id, value: option.id, id: `${question.id}-${option.id}`}),
        optionText(option, question.type)
      );
      options.append(label);
    }
    const submit = create('button', {type: 'submit'}, 'راجع الإجابة');
    const reminder = paragraph('اختار إجابة الأول، وبعدها راجع السبب.', 'validation-message');
    reminder.hidden = true;
    reminder.setAttribute('role', 'alert');
    const form = create('form');
    form.append(options, submit, reminder);
    const feedback = create('div', {class: 'feedback', role: 'status', 'aria-live': 'polite', tabindex: '-1', hidden: ''});

    form.addEventListener('submit', event => {
      event.preventDefault();
      if (answers.has(question.id)) return;
      const chosen = form.querySelector('input:checked')?.value;
      reminder.hidden = Boolean(chosen);
      if (!chosen) return;
      const isRight = chosen === question.correctOptionId;
      answers.set(question.id, isRight);
      feedback.classList.toggle('correct', isRight);
      feedback.replaceChildren(...verdict(question, chosen));
      feedback.hidden = false;
      // The pressed button is about to be disabled, so the keyboard continues from the explanation.
      if (form.contains(document.activeElement)) feedback.focus({preventScroll: true});
      options.disabled = true;
      submit.disabled = true;
      updateScore();
    });

    const card = create('div', {class: 'question', 'data-question': question.id});
    card.append(questionLabels(question), form, feedback, sourceLinks(question.sourceRefs));
    if (question.provenance.kind !== 'new') card.append(questionOrigin(question));
    return card;
  }

  function startAgain() {
    answers.clear();
    for (const card of document.querySelectorAll('.question')) {
      card.querySelector('form').reset();
      card.querySelector('fieldset').disabled = false;
      card.querySelector('button').disabled = false;
      card.querySelector('.validation-message').hidden = true;
      const feedback = card.querySelector('.feedback');
      feedback.hidden = true;
      feedback.replaceChildren();
    }
    updateScore();
  }

  // Questions of older exams with a model answer to read.
  function essayCard(essay) {
    const original = (lesson.historicalItems || []).find(item => item.id === essay.originalId);
    const card = original ? originalQuestion(original) : create('div', {class: 'original-reference'});
    if (!original) card.append(create('p', {lang: 'en', dir: 'ltr'}, essay.prompt));
    card.append(paragraph('إجابة للمذاكرة · حل مستقل', 'small'), create('p', {class: 'answer', lang: 'en', dir: 'ltr'}, essay.answer));
    if (essay.explanation) card.append(paragraph(essay.explanation, 'answer-explanation'));
    card.append(sourceLinks(essay.sourceRefs));
    return card;
  }

  /* Slides, sources and terms */

  function slideCard(number) {
    const title = FIRST_UNIT_SLIDES[number] && unit.id === 'os-01' ? FIRST_UNIT_SLIDES[number] : `Chapter ${unit.chapter}`;
    const file = `${unit.sourceDirectory}/${slideName(number)}`;
    const summary = create('summary');
    summary.append(`سلايد ${number} · `, create('bdi', {lang: 'en', dir: 'ltr'}, title));
    const caption = create('div', {class: 'caption'});
    caption.append(create('a', {href: file, target: '_blank', rel: 'noopener'}, `افتح صورة سلايد ${number} بالحجم الكامل`));
    const card = create('details', {class: 'source-slide', id: `source-${number}`});
    card.append(
      summary,
      create('img', {
        src: file,
        width: '1600',
        height: '1200',
        loading: 'lazy',
        alt: `سلايد ${number} من المحاضرة الأصلية: ${title}. شرح الفكرة موجود فوق.`
      }),
      caption
    );
    return card;
  }

  // A closed slide opens when a link leads to it, also when the address already names it.
  function openSlide(hash) {
    const slide = /^#source-\d+$/.test(hash) ? byId(hash.slice(1)) : null;
    if (slide) slide.open = true;
  }

  function sourceNotes() {
    const [lecture, ...others] = lesson.sources;
    const box = create('div', {class: 'provenance'});
    box.append(
      paragraph(lecture.credit || `Original course source · Chapter ${unit.chapter}`),
      paragraph('صور السلايدات من نسخة محوّلة لملف المحاضرة. تقدر تفتح الأصل وتقارنه بالشرح.')
    );
    for (const source of others) {
      box.append(
        create('a', {href: source.url, target: '_blank', rel: 'noopener'}, source.title),
        paragraph(source.note || 'مصدر إضافي مرتبط بالدرس.')
      );
    }
    const versions = create('details');
    versions.append(create('summary', {}, 'هوية المصادر ونسخة الدرس'));
    for (const source of lesson.sources) {
      versions.append(paragraph(source.title), create('p', {class: 'fingerprint', lang: 'en'}, `SHA-256: ${source.sha256}`));
    }
    versions.append(paragraph(`نسخة الدرس ${lesson.version} · دليل التأليف ${lesson.guideVersion}`));
    box.append(versions);
    return box;
  }

  function termCard({id, term, translation, definition, explanation}) {
    const inArabic = (text, className) => {
      const element = paragraph(text, className);
      element.setAttribute('lang', 'ar');
      return element;
    };
    const card = create('article', {class: 'glossary-entry', 'aria-labelledby': `term-${id}`});
    card.append(
      create('h3', {id: `term-${id}`, lang: 'en', dir: 'ltr'}, term),
      inArabic(translation, 'term-translation'),
      create('p', {class: 'term-definition', lang: 'en', dir: 'ltr'}, definition),
      inArabic(explanation, 'term-explanation')
    );
    return card;
  }

  /* Page */

  function showIntroduction() {
    const {title, subtitle, concepts} = lesson;
    const heading = document.querySelector('.intro h1');
    heading.textContent = title;
    heading.setAttribute('lang', isArabic(title) ? 'ar' : 'en');
    heading.setAttribute('dir', isArabic(title) ? 'rtl' : 'ltr');
    document.querySelector('.intro .lead').replaceWith(paragraph(subtitle, 'lead'));
    document.querySelector('.intro .primary').href = `#${concepts[0].id}`;
    document.querySelector('.lesson-label bdi').textContent = unit.id.toUpperCase();
    const chapter = document.querySelector('.lesson-label span');
    chapter.textContent = `Chapter ${unit.chapter}`;
    chapter.setAttribute('lang', 'en');
    chapter.setAttribute('dir', 'ltr');
    const advice = unit.id === 'os-01'
      ? 'ابدأ هنا حتى لو لسه ما حضرتش المحاضرة.'
      : 'راجع الدرس اللي قبله لو المصطلحات لسه جديدة عليك.';
    document.querySelector('.scope').textContent = `Chapter ${unit.chapter} · Slides ${unit.pages[0]}–${unit.pages.at(-1)} · ${advice}`;
    document.title = `${unit.id.toUpperCase()} · ${title} | Kernal`;
    byId('review-status').textContent = unit.reviewed
      ? 'راجعه وكيل ذكاء اصطناعي مستقل مع الرجوع للمصادر؛ دي مش مراجعة مُحاضر'
      : 'نسخة شغل لسه قيد المراجعة؛ متتعاملش معاها كمحتوى معتمد.';
  }

  function showNavigation(hasMixedQuestions) {
    const contents = lesson.concepts.map(concept => create('a', {href: `#${concept.id}`, lang: 'en'}, concept.title));
    if (hasMixedQuestions) contents.push(create('a', {href: '#mixed'}, 'جرّب بنفسك'));
    contents.push(create('a', {href: '#sources'}, 'السلايدات والمصادر'), create('a', {href: '#glossary'}, 'كل المصطلحات'));
    document.querySelector('.lesson-index nav').replaceChildren(...contents);

    const {units} = window.OSCourseCatalog;
    const position = units.findIndex(other => other.id === unit.id);
    for (const [neighbour, label] of [[units[position - 1], 'الدرس اللي فات'], [units[position + 1], 'الدرس اللي بعده']]) {
      if (neighbour?.reviewed) {
        byId('unit-pagination').append(create('a', {href: `?unit=${neighbour.id}`}, `${label} · ${neighbour.id.toUpperCase()}`));
      }
    }
  }

  const mixedQuestions = lesson.questions.filter(question => question.placement === 'mixed');
  const essays = lesson.essayReferences || [];
  showIntroduction();
  showNavigation(mixedQuestions.length > 0);
  byId('lesson-content').append(...lesson.concepts.map(conceptSection));
  byId('mixed').hidden = !mixedQuestions.length;
  byId('mixed-questions').append(...mixedQuestions.map(questionCard));
  byId('essay').hidden = !essays.length;
  byId('essay-content').append(...essays.map(essayCard));
  byId('original-source-link').href = lesson.sources[0].url;
  byId('source-slides').append(...unit.pages.map(slideCard));
  byId('provenance').append(sourceNotes());
  byId('glossary-content').append(...lesson.glossary.map(termCard));
  byId('reset').addEventListener('click', startAgain);
  updateScore();

  window.addEventListener('hashchange', () => openSlide(window.location.hash));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#source-"]');
    if (link) openSlide(link.getAttribute('href'));
  });
  openSlide(window.location.hash);
})();
