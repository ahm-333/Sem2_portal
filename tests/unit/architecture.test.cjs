const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {test} = require('node:test');
const {readSiteData} = require('../../tools/check-data.cjs');
const {root} = require('../support/portal.cjs');

const site = readSiteData(root);
const arch = site.studyCourses.find(course => course.folder === 'arch');
const chapter = arch?.lessons[1];
const quiz = arch?.chapterQuizzes[1];
const course = site.courses.find(item => item.id === 'computer-architecture');

test('CS221 offers a lesson, practice, summary and topic videos for chapter 1', () => {
  assert.ok(chapter && quiz && arch.summaries[1]);
  assert.equal(chapter.pdfPath, course.lectures[0].slidesUrl);
  assert.equal(chapter.bookPath, course.lectures[0].localFile);
  assert.equal(arch.summaries[1].lessonUrl, 'lesson.html?lecture=1');
  assert.equal(arch.summaries[1].examQA.length, 10);
  const hub = site.power[course.id];
  assert.equal(hub.interactiveHub.items.length, 8);
  assert.equal(hub.chapterQuizzes.length, 8);
  assert.equal(hub.interactiveHub.items[0].url, 'study/arch/lesson.html?lecture=1');
  assert.equal(site.settings[course.id].studyLectures.join(), '1,2,3,4,5,8,6,7');
  assert.ok(course.videoExplanations.filter(clip => clip.lectureId === 1).every(clip => /Chapter 01/.test(clip.subtitle)));
});

test('the topic-led lesson covers every source slide and book page with no standalone workshop', () => {
  assert.equal(chapter?.slides.length, 57);
  const covered = new Set();
  assert.equal(chapter.teachingMode, 'topics');
  assert.equal(chapter.topics.length, 9);
  const topics = chapter.topics.flatMap(topic => topic.deeper.flatMap(group => group.refs)).concat(chapter.recapRefs);
  assert.deepEqual([...topics].sort((a, b) => a - b), Array.from({length: 57}, (_, i) => i + 1));
  assert.ok(chapter.recap.length && chapter.recap.every(([, ar, en]) => ar && en));
  for (const file of [chapter.pdfPath, chapter.bookPath]) assert.ok(fs.statSync(path.join(root, file)).size > 1000);
  for (const topic of chapter.topics) {
    assert.match(topic.intro, /\p{Script=Arabic}/u);
    assert.ok(topic.terms.every(t => t.ar && t.en));
    assert.ok(topic.idea && topic.takeaway && topic.examFocus && topic.examTip);
    assert.doesNotMatch(topic.title, /\p{Script=Arabic}/u);
    assert.ok(topic.practice.length >= 6, 'topics still have a deck after removing the book problems');
    assert.ok(topic.memory.length >= 2 && topic.memory.every(card => card.cues.length && card.answer && card.how));
    assert.ok(topic.terms.every(term => term.keys.every(key => term.en.includes(key))));
    const example = quiz.questions.find(q => q.id === topic.walk.ref);
    assert.ok(example && example.q.includes(topic.walk.cue), topic.title);
    assert.equal(new Set(topic.practice).size, topic.practice.length);
    assert.ok(topic.practice.every(id => quiz.questions.some(q => q.id === id && q.topicId === topic.id)));
  }
  for (const slide of chapter.slides) {
    const topic = chapter.topics.find(entry => entry.id === slide.topicId);
    assert.ok(slide.topicId === 'recap' || topic?.deeper.some(group => group.refs.includes(slide.num)), slide.title);
    assert.ok(slide.nbPages.length && slide.notebook.lines.length && slide.points.length, slide.title);
    assert.match(slide.points[0].desc, /\p{Script=Arabic}/u);
    assert.match(slide.notebook.lines[0].en, /[a-z]/i);
    slide.nbPages.forEach(number => covered.add(number));
  }
  assert.deepEqual([...covered].sort((a, b) => a - b), Array.from({length: 44}, (_, i) => i + 1));
});

test('sheet, midterm and chapter review remain independent; the retired book problems are absent', () => {
  const bySource = source => quiz.questions.filter(q => q.group === source);
  assert.ok(quiz);
  assert.deepEqual(bySource('doctor').map(q => q.num).join(), '1.1,1.2,1.3,1.4,1.5,1.6,1.7,1.8,1.9,1.10');
  assert.deepEqual(bySource('mid').map(q => q.num).join(), '1,2,3,4');
  assert.equal(bySource('mid').map(q => q.correct).join(), '1,0,1,2');
  assert.equal(bySource('review').length, 9);
  assert.equal(bySource('problem').length, 0);
  assert.equal(bySource('archive').length, 26);
  assert.equal(bySource('practice').filter(q => !q.id.startsWith('plus-')).length, 28);
  assert.ok(bySource('archive').every(q => /(?:Mid|Final).*20\d{2}/.test(q.source) && q.num));
  assert.ok(bySource('practice').every(q => q.source.startsWith('Practice')));
  assert.equal(quiz.questions.filter(q=>q.group!=='external').length,90);
  assert.ok(quiz.questions.filter(q=>q.group==='external').every(q=>q.sourceUrl==='https://computer-architecture-tareknegm.vercel.app/'));
  assert.equal(new Set(quiz.questions.map(q => q.id)).size, quiz.questions.length);
  for (const question of quiz.questions) {
    assert.ok(!question.notIncluded && question.source && question.whyPoints.length, question.id);
    assert.ok(chapter.slides.some(s => s.num === question.slide), question.id);
    if (question.options) assert.ok(question.options[question.correct], question.id);
    else assert.ok(question.modelAnswerEn.every(s => !/\p{Script=Arabic}/u.test(s)), question.id);
  }
  assert.match(bySource('doctor')[6].q, /Embedded/);
  assert.match(bySource('review')[6].q, /Moore/);
  assert.ok(!chapter.topics.some(topic => topic.practice.some(id => id.startsWith('pb-'))));
});

test('architecture notes use the English exam terms, including the recap and answer hints', () => {
  const displayed = JSON.stringify([chapter, arch.summaries[1], quiz]).replace(/[\u0640\u064b-\u065f]/g, '');
  assert.doesNotMatch(displayed, /\u062a\u0639\u0644\u064a\u0645(?:\u0627\u062a|\u0629|\u0647|\u062a\u064a\u0646)|\u0645\u0633\u062c\u0644|\u0633\u062c\u0644\u0627\u062a/);
  assert.ok(chapter.topics.slice(1).every(t => t.bridge && t.bridge.length > 20));
  assert.ok(chapter.topics.find(t => t.id === 'execution').intro.includes('Instruction'));
  assert.ok(chapter.topics.find(t => t.id === 'execution').intro.includes('Register'));
});

test('Chapter 3 publishes only sections 3.1 to 3.4 and each assigned source slide exactly once', () => {
  const lesson = arch.lessons['2'];
  assert.equal(lesson.chapterId, '3');
  assert.equal(lesson.bookOffset, 79);
  assert.equal(lesson.bookPath, course.lectures[1].localFile);
  assert.equal(lesson.pdfPath, course.lectures[1].slidesUrl);
  assert.match(lesson.scope, /3\.1–3\.4 only/);
  const refs = lesson.topics.flatMap(topic => topic.deeper.flatMap(group => group.refs));
  assert.deepEqual([...refs].sort((a, b) => a - b), Array.from({length: 28}, (_, i) => i + 1));
  assert.ok(lesson.slides.every(s => s.nbPages.every(n => n >= 1 && n <= 23)));
  const bank = arch.chapterQuizzes['3'];
  assert.equal(bank.questions.filter(q=>q.group!=='external').length, 53 + site.studyCourses.find(c => c.folder === 'arch').exams['final-dec-2025'].questions.filter(q => q.studyUrl?.startsWith('lesson.html?lecture=2#')).length);
  assert.equal(arch.summaries['2'].examQA.length, 11);
  assert.deepEqual(Array.from(bank.questions.filter(q => q.group === 'doctor'), q => q.num),
    Array.from({length: 11}, (_, i) => `3.${i + 1}`));
  for (const topic of lesson.topics) {
    assert.ok(topic.memory.length >= 2 && topic.practice.length >= 2);
    const example = bank.questions.find(q => q.id === topic.walk.ref);
    assert.ok(example && example.q.includes(topic.walk.cue), topic.id);
    assert.ok(topic.practice.every(id => bank.questions.some(q => q.id === id)));
  }
});

test('the two trace problems use their own opcode sets and preserve memory until STORE', () => {
  const examples = arch.lessons['2'].topics.find(topic => topic.id === 'problems').cases;
  const [lecture, sheet, lectureTime, sheetTime] = examples;
  const lectureTrace = lecture.tables[0].rows;
  const sheetTrace = sheet.tables[0].rows;
  assert.equal(lectureTrace.length, 6);
  assert.equal(sheetTrace.length, 6);
  assert.deepEqual(Array.from(lectureTrace[5].slice(1)), ['303', '2941', '0005', '0003', '0005']);
  assert.deepEqual(Array.from(sheetTrace[5].slice(1)), ['218', '4401', '101A', '0012', '101A']);
  assert.ok(sheetTrace.slice(0, -1).every(row => row[5] === '1008'));
  assert.equal(sheetTrace[3][3], '101A');
  assert.match(lectureTime.check, /resumes at t = 40/);
  assert.match(sheetTime.check, /finish at t = 50/);
  assert.equal(sheetTime.tables[0].rows[0][2], '6 → 36');
  assert.equal(sheetTime.tables[0].rows[0][3], '6 → 16');
});

test('architecture covers all 56 assigned questions, original sources, visible figures and video scope notes', () => {
  const series = [[1,1,10],[2,3,11],[3,4,8],[4,5,8],[5,7,6],[6,14,7],[7,20,6]];
  const ids = new Set();
  for (const [ordinal, id, expected] of series) {
    const lesson = arch.lessons[ordinal];
    assert.equal(lesson.chapterId, String(id));
    assert.ok(lesson.scopeNote && lesson.overview.paragraphs.length >= 2);
    assert.ok(lesson.videoCoverage.videos.length && lesson.videoCoverage.note);
    assert.ok(lesson.videoCoverage.videos.every(v => v.url && v.scopeLabel && v.author));
    assert.equal(arch.summaries[ordinal].examQA.length, expected);
    const dr = arch.chapterQuizzes[id].questions.filter(q => q.group === 'doctor');
    assert.equal(dr.length, expected);
    dr.forEach(q => ids.add(q.num));
    assert.ok(lesson.topics.every(t => t.titleAr && t.terms.every(term => term.ar.length > 45)));
    for (const t of lesson.topics) {
      if (t.leadFigure) assert.ok(lesson.figures[t.leadFigure], t.leadFigure);
    }
    if (lesson.problemsId) assert.ok(lesson.topics.find(t => t.id === lesson.problemsId)?.cases.length);
  }
  assert.equal(ids.size,56);
  const papers = arch.exams;
  assert.equal(papers['mid-2026'].questions.length,15);
  assert.ok(papers['mid-2026'].questions.every(q => !q.notIncluded));
  assert.equal(papers['final-dec-2025'].questions.length,31);
  assert.equal(papers['final-dec-2025'].questions.filter(q => q.notIncluded).length,9);
  assert.ok(papers['final-dec-2025'].questions.filter(q => q.notIncluded).every(q => q.notIncludedReason));
  for (const p of [papers['mid-2026'],papers['final-dec-2025']]) {
    assert.ok(p.questions.every(q => !q.options || q.whyPoints.length === q.options.length));
  }
  const mock = papers['practice-40'];
  assert.ok(mock.isMock);
  assert.equal(mock.questions.reduce((n,q) => n+q.points,0),60);
  assert.equal(mock.questions.filter(q => q.type === 'mcq').reduce((n,q) => n+q.points,0),24);
});

test('every chapter gains ten four-choice problems and three written prompts with source and topic provenance', () => {
  for (const ch of [1,3,4,5,7,14,20]) {
    const pack = arch.chapterQuizzes[ch];
    const added = pack.questions.filter(q => q.id.startsWith('plus-'));
    assert.equal(added.length,13);
    assert.equal(added.filter(q => q.options?.length === 4).length,10);
    assert.equal(added.filter(q => q.type === 'essay').length,3);
    assert.ok(added.every(q => q.sourceUrl && q.source && q.origin && q.topicId));
    assert.ok(added.every(q => q.options ? q.whyPoints.length===4 && q.options[q.correct] : q.modelAnswerEn.length));
  }
});

test('Chapter 10 is tied to the eleven-page supplied extract, with original exam prompts rather than a fabricated sheet', () => {
  const fp = arch.lessons['8'];
  const bank = arch.chapterQuizzes['10'];
  assert.equal(fp.id, '8');
  assert.equal(fp.chapterId, '10');
  assert.match(fp.scope, /10\.4 only/);
  assert.ok(!fp.topics.some(t=>t.id==='fp-division'));
  const pages = new Set(fp.slides.flatMap(n => Array.from(n.nbPages)));
  assert.deepEqual([...pages].sort((a,b) => a-b), Array.from({length:11},(_,i) => i+1));
  assert.equal(bank.questions.filter(q => q.group === 'doctor').length,5);
  assert.equal(bank.questions.filter(q => q.type === 'mcq').length,22);
  assert.equal(bank.questions.filter(q => q.type === 'essay').length,10);
  assert.ok(bank.questions.every(q => q.sourceUrl && (q.options ? q.whyPoints.length === q.options.length : q.modelAnswerEn.length)));
  const cases = fp.topics.flatMap(t => t.cases || []);
  assert.equal(cases.length,7);
  assert.equal(cases.find(c=>c.id==='fp-doctor-95').check,'0 10000010 00110000000000000000000');
  assert.match(cases.find(c => c.id === 'fp-encode-7125').check,/40E40000/);
  assert.match(cases.find(c => c.id === 'fp-263').check,/4383A666/);
  assert.equal(arch.summaries['8'].examQA.length,5);
  assert.ok(arch.summaries['8'].glossary.length >= 16);
});
