# How the site is organised

Kernal is a static site: HTML, CSS and plain JavaScript, with no framework and no server. GitHub Pages serves the files of `main` as they are, so everything a page needs is committed, including the few files that `npm run build` generates.

To add lectures, quizzes or videos, read [ADDING-CONTENT.md](ADDING-CONTENT.md) instead. This page is for changing the site itself.

## Folders

| Folder | What it holds |
|---|---|
| `index.html`, `subject.html` | The portal. Both are the same document at two addresses; `subject.html` is generated from `index.html` |
| `js/data/` | The portal's content: courses, timetable, cards, news, pictures of files |
| `js/data/generated/` | Made by `npm run build`; never edited by hand |
| `js/portal/` | The portal itself, one file for each page, window or tool |
| `js/shared/` | Services that several pages use: storage, progress, display mode, backup |
| `js/lesson/` | The database lesson page, and the parts of it that the portal's own reader shares |
| `js/study/` | The bar and the saved history of the study pages that have a design of their own |
| `study/engine/` | The engine of slide lessons, quizzes, summaries and guides, shared by the courses |
| `study/<course>/` | A course's study pages, their settings (`*-config.js`) and content (`data/`) |
| `education-preview/os/` | The Operating Systems course: 19 units and their slides |
| `css/portal/` | The portal's look, one file for each of its parts |
| `css/` | `palette.css` (the colours of the three display modes, for the whole site), `study-theme.css` (controls of all study pages), `study-shell.css` (older study pages), `lesson-workspace.css` (database lesson); `tailwind.css` and `study/` are generated |
| `images/` | Pictures of the courses and the notebook of the home page |
| `materials/` | Lecture files, slide pictures, and `previews/`: the first pages of each lecture file |
| `tools/` | Build, data checks, local server, packaging, WhatsApp import |
| `tests/` | `unit/`, `browser/`, `support/` and `content-record.json` |
| `automation/` | n8n and WhatsApp containers; not part of the site |

## The portal

One document shows every page: `js/portal/router.js` reads the address, and the page that it names draws itself into `<main id="content">`.

| Address | Page | File |
|---|---|---|
| `index.html#home`, `#courses`, `#about` | Home: introduction, a card for each course, quick desk | `home-page.js` |
| `index.html#study` | One course at a time | `study-page.js` |
| `index.html#schedule` | Timetable and next class | `schedule-page.js` |
| `subject.html?id=<course>&tab=<tab>` | A course: `files`, `interactive`, `videos`, `summaries`, `quizzes`, `lab` | `course-page.js`, `course-entries.js` |

The head of `router.js` lists the rest of the address: `mode`, `view`, `item` and `action`. Addresses of earlier versions are still understood.

A page is an object with `title()`, `draw()`, and, where it needs them, `afterDraw()`, `refreshClock()` (every minute) and `refreshProgress()` (after a change in the student's progress). The parts share `window.KernalPortal`, which `core.js` starts:

- `portal.onClick(selector, action)`: one listener for the whole document, so a part that is drawn again needs no new listeners
- `portal.dialog`: the one dialog, `open(kind, title, body)`, and `say(text)` for a short message
- `portal.courses`, `portal.content`: names, colours and addresses of the courses, and what each of them offers
- `portal.view`: what is shown now: page, course, tab, search, day

`js/portal/course-content.js` is where the data becomes entries. `tabs` in `js/data/course-settings.js` chooses what a course shows: a chosen tab appears as soon as the course has an entry for it, and what is not chosen stays out of the whole portal, the search, the tools and the links between a lecture and its lesson included. The data and the student's saved progress stay as they are, so a tab can be turned on again at any time. The tests visit the hidden tabs too (`everyTab` in `tests/support/browser.cjs`).

## Scripts

Scripts are ordinary files, loaded in order with `<script defer>`. Each one is wrapped in a function and offers at most one global name:

| Name | From | For |
|---|---|---|
| `KernalPortal` | `js/portal/` | The parts of the portal |
| `PortalStorage` | `js/shared/storage.js` | Safe reading and writing of the browser's storage |
| `PortalStudyState` | `js/shared/study-state.js` | Started and finished lectures, last place, quiz answers |
| `PortalStudyProgress`, `PortalStudyRecorder` | `js/shared/` | Percentages and completion marks; what a study page adds to them |
| `PortalPracticeStore`, `PortalStudyBackup` | `js/shared/` | Saved answers of the study pages; the backup file |
| `PortalCatalog`, `PortalContentLinks` | `js/shared/` | The key of every lecture and the page behind it |
| `PortalTheme`, `PortalModeButton` | `js/shared/` | Display mode and its button |
| `PortalUI`, `PortalMedia`, `PortalQuizChoices` | `js/shared/` | Escaping and icons, safe links, order of options |
| `StudentProfile` | `js/shared/student-profile.js` | Group, section and timetable |
| `KernalStudy` | `study/engine/` | `startLesson`, `startQuiz`, `startSummary` and the guides |

A slide lesson is one engine and one settings file. `study/cg/lesson.html` loads the engine and then `study/cg/lesson-config.js`, which names the lectures, their data files, the labels and the order of the cards. Another course with slide lessons needs its own folder with a page, a settings file and data, and no change in the engine.

Report Writing has no slides to go through, so `study/rw/lesson-page.js` is a page of its own: the explanation in parts, "if you see this, choose that", flash cards and questions. It uses the engine's bar and tools. The same page shows the test over all lectures (`?lecture=exam`) and the questions that the doctor handed out last (`?lecture=doctor`). The head of that file describes its data.

## Stylesheets

| Pages | Stylesheets |
|---|---|
| Every page | `css/palette.css` first |
| The portal | `css/portal/*.css`, in the order of `index.html` |
| Lessons, quizzes, summaries, guides, code chapters, Report Writing | `study/engine/*.css`, then the course's own, then `css/study-theme.css` |
| Database lesson, Operating Systems, course guides and the older pages | `css/study-shell.css` and the page's own, then `css/study-theme.css` |

Colours are variables that change with `data-theme` on `<html>`; see [DESIGN.md](../DESIGN.md).

## What the browser remembers

Everything stays in the student's own browser. A key is never renamed, because it holds real answers.

| Key | Content |
|---|---|
| `sem2_study_v1:*` | History of lectures, one entry for each change (see below) |
| `sem2_standalone_v1:*`, `sem2_standalone_check_v1:*` | Open section and finished sections of the older pages |
| `sem2_cg_*`, `sem2_ds_*`, `sem2_rw_*` | Place in a lesson, answers of quizzes and exams, reading settings |
| `sem2_active_exam_v1:<course>` | The open practice midterm |
| `sem2_study_timer_*` | Study timer |
| `sem2_student_profile`, `sem2_portal_theme`, `sem2_read_notifications_v1` | Group and section, display mode, read news |

`js/shared/practice-store.js` lists what goes into the backup file. A new kind of saved data has to be added there; `tests/browser/saved-work.test.cjs` fails until it is either included or named as left out.

**The history** is a list of small operations that are only ever added, so two open tabs cannot overwrite each other. Nothing removes old operations. Reading them is quick, since each one is checked once, but a very active student will come near the browser's limit after a few terms of use. Joining old operations into one is possible with the existing `replace-bundle` operation; it needs a decision and careful tests first.

**A lecture is complete** when the student marks it, sees all its slides, or finishes its quiz. A database lecture has a full quiz, so it can only be marked by hand while its course does not show its lessons. The percentage of a course counts the lectures that the course shows.

## Build and publishing

`npm run build` creates, from the sources:

- `subject.html`: the same document as `index.html`
- `css/tailwind.css` and `css/study/`: the Tailwind classes that the older pages use
- `js/vendor/lucide.min.js`: only the icons that the site names
- `js/data/generated/study-catalog.js`: which database lectures have a quiz
- `js/data/generated/question-bank.js`: the questions of the practice midterm, collected from all quizzes

These files are committed. A test compares them with a fresh build, so a forgotten `npm run build` is noticed.

`npm run package` writes `dist/` for Vercel: the same pages with shortened scripts, and one script and one stylesheet for each busy page. `vercel.json` holds the security headers. The pages may not use inline scripts or handlers such as `onclick`, except for the older explanation pages, which were written that way.

## Checks

| Command | Checks |
|---|---|
| `npm run validate` | Every course, link, lesson, slide picture and question (`tools/data-validation.cjs`) |
| `npm run lint` | Code |
| `npm test` | Shared scripts, tools, generated files, packaging, and that no explanation or question changed (`tests/content-record.json`) |
| `npm run test:browser` | The site in a real browser: every page in the three modes, on phone and computer, in several tabs, without storage, printed, and as published |
| `npm run verify` | All of them |

Browser tests need `npx playwright install chromium` once. `PORTAL_TEST_ENGINE` selects `firefox` or `webkit`, and `PORTAL_TEST_CHANNEL=msedge` uses the installed Edge. A failed test leaves a picture in `test-results/browser/`.

## Older pages

`study/ds/lecture-1`, `-2`, `-3`, `-4`, `-7`, `study/ds/question-bank.html` and `study/cg/chapter-1`, `-2`, `-3` came before the slide lessons and the present design. No page links to them now, but shared links still open them, and the first and third Data Structures pages still give questions to the practice midterm.
