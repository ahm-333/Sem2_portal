# Lesson Unification & Integrated Presentation Verification (`#39` / `WP-08`)

- **Issue:** `ahm-333/Sem2_portal#39` (`[Learning UI 12] Verify the combined lessons and presentation before release acceptance`, parent `#27`, feeds `#15`)
- **Defect Ledger Ref:** `DL-016`
- **Verified Base Commit:** `50507ad83ecb0883f68248502fe93c930c37f08a` (`codex/wp-08-issue-39-learning-ui-12`)
- **Runtime:** Windows, Node `v24.13.0`, Playwright Chromium (`headless: true`, isolated `127.0.0.1` ports)

## Scope & Bounded Evidence Files

This verification pass leaves all runtime source files, protected `<body>` HTML files, manifests, and `package.json` read-only, delivering traceable evidence across the four bounded files:

- [`tests/lesson-integration-browser.cjs`](../../../tests/lesson-integration-browser.cjs) — standalone Playwright integration suite (`6/6` scenarios).
- [`tests/production-browser.cjs`](../../../tests/production-browser.cjs) — packaged `dist/` release verification expanded to `162` checks (`console.error`, `db-lesson` depth-invariant bundles, lazy data execution, 42 routes at `320px` across 3 themes, and `vercel.json` CSP enforcement).
- [`docs/review/lesson-unification/REVIEW.md`](REVIEW.md) — this review record.
- [`docs/review/lesson-unification/acceptance.json`](acceptance.json) — machine-readable acceptance and coverage record for `#15`.

## What Was Verified

### 1. Database Systems Unification & Authored Record Preservation
- **`node tools/check-lesson-content.cjs`** passed cleanly (`0` errors):
  - `62` slide images verified against SHA-256 hashes in `docs/education/DB-CONTENT-MANIFEST.json` (`30` Lecture 2 + `32` Lecture 3).
  - `13` topic blocks (`7` Lecture 2 + `6` Lecture 3).
  - `62` slide explanations (`30` + `32`).
  - `166` authored question records (`34` topic + `20` full + `30` micro = `84` for Lecture 2; `20` topic + `30` full + `32` micro = `82` for Lecture 3). Note: `166` is the authored record count across views, not deduplicated concepts.
- **`tests/lesson-integration-browser.cjs`** (`integration-db-both-lessons-166-records-62-slides-and-journey`) exercised both `study/db/lesson.html?lecture=2` and `study/db/lesson.html?lecture=3` end-to-end:
  - Topic block rendering (`7` + `6`), contextual `[data-jump-slide]` -> `#slide-detail-view` -> original `materials/slides/db-lec*/slide_*.png` (`naturalWidth > 0`) -> `#slide-zoom-modal` + `Escape` focus return -> `[data-return-to-topic]` focus restoration to `#topic-block-1`.
  - `#practice-hub` group isolation (`34` / `20` / `30` on Lecture 2; `20` / `30` / `32` on Lecture 3), topic answer + `#btn-reset-topic-practice` reset, lazy `course-question-bank.js` failure -> retry recovery, and `QuotaExceededError` -> `#study-save-status` storage warning.

### 2. All 30 Curriculum Modules, 4 Study Indexes, 6 Courses & 320px 3-Theme Reflow
- Verified all `30` distinct curriculum module routes from `js/study-modules.js` (`5` DS lectures, `3` CG chapters, `2` DB canonical lessons, `1` Architecture chapter, `19` OS units), `4` study indexes (`study/{arch,db,ds,cg}/index.html`), `study/ds/question-bank.html`, `index.html`, and `6` `subject.html?id=...` surfaces (`42` routes total) in both source (`tests/lesson-integration-browser.cjs`) and packaged `dist/` (`tests/production-browser.cjs`):
  - `320px` narrow viewport across `light`, `dark`, and `reading` themes: `scrollWidth <= innerWidth` (`overflow === 0px`) on all `42` routes, including post-containment `study/ds/lecture-2.html` and `study/db/lesson.html?lecture={2,3}` across `320px`, `390px`, and `1440px`, plus a `720x450` 200%-zoom proxy + `#workspace-font-zoom-in` + `auditActionContrast` check on `#workspace-container`.
- Exercised interactive module families (`integration-interactive-modules-ds-cg-arch-os-and-continue`):
  - `study/ds/question-bank.html` (`97` records, live search debounce).
  - `study/ds/lecture-4.html` (`#arr-sim-next` stepping `خطوة 1/6` -> `خطوة 2/6`).
  - `study/ds/lecture-7.html` (TOC drawer `Escape` close + tree quiz feedback).
  - `study/cg/chapter-1.html`, `chapter-2.html` (`48` `QUIZ_QUESTIONS`, option answer explanation), `chapter-3.html` (`34` `QUIZ_QUESTIONS`, `#screenCoordSvg` pixel readout).
  - `study/arch/chapter-7.html` (`#tab-lesson2` -> `index.html#continue` resume).
  - `education-preview/os/index.html?unit=os-09` (radio interaction + `index.html#continue` registration).

### 3. Legacy URLs, Location Precedence, Multi-Tab Sync & `#13` Atomic Backup
- `integration-legacy-aliases-precedence-multitab-reload-bfcache` verified:
  - `study/db/chapter-1.html#block-3` -> `lesson.html?lecture=2#topic-block-3`, `study/db/chapter-1.html#quiz-section` -> `lesson.html?lecture=2&view=practice`, `study/db/chapter-2.html#block-4` -> `lesson.html?lecture=3#topic-block-4`, and `subject.html?id=database-systems&item=...&action=internal-study&tab=original&slide=3`.
  - Explicit `?lecture=2&view=topics#topic-block-2` overriding stored `slideId: 9`; full-quiz answers surviving reload; multi-tab theme sync; `pageshow` (`persisted: true`) theme sync; and `history.back()` navigation.
- `integration-backup-13-roundtrip-guards-and-csp-compliance` verified `window.PortalStudyBackup`:
  - `exportBackup()`, `inspectBackup()`, and `restoreBackup(..., { confirmed: true, expectedRevision })` round-tripping DB `quiz` + `sem2_standalone_v1` bridge + `sem2_standalone_check_v1` check across reload.
  - Rejection of unconfirmed restore, corrupt JSON (`invalid_json`), future schema version (`unsupported_version`), and `__proto__` prototype pollution without mutating existing storage or `Object.prototype`, while preserving `sem2_student_profile`, `sem2_portal_theme`, and unrelated keys.

### 4. Packaged `dist/` Bundles & Route-Scoped `vercel.json` CSP Compliance
- **`npm run test:production`** (`tests/production-browser.cjs`, `162` checks) verified on `dist/`:
  - `dist/assets/` bundles generated by `tools/package-site.cjs`:
    - `home.9aa80afa487b.js` (`435,337` bytes) & `home.e3d2626ef34e.css` (`198,739` bytes)
    - `subject.fd8fe2a67527.js` (`605,051` bytes) & `subject.5626daae3da0.css` (`188,817` bytes)
    - `db-lesson.9fa2fbf6865d.js` (`179,270` bytes) & `db-lesson.91e5c3064daf.css` (`99,974` bytes)
  - `dist/study/db/lesson.html` references exactly 1 depth-invariant `../../assets/db-lesson.<hash>.js` and 1 non-font `../../assets/db-lesson.<hash>.css`, while keeping `../../css/fonts/...` external.
  - Packaged lazy/minified scripts execute cleanly under both `/` and `/Sem2_portal/` with `0` console errors, `0` page errors, `0` HTTP `>= 400` responses, and `0` external CDN requests:
    - `LECTURE_EXPLANATIONS` (`30` + `32` slides) and `COURSE_QUESTION_BANK` (`34`/`20`/`30` and `20`/`30`/`32` questions) in `dist/study/db/lesson.html`.
    - `DS_QUESTION_BANK_DATA` (`97` questions) in `dist/study/ds/question-bank.html`.
    - `QUIZ_QUESTIONS` (`48` in `study/cg/chapter-2.html`, `34` in `study/cg/chapter-3.html`).
    - All `19` OS units (`os-01`..`os-19`), including interactive radio checks on `os-01` and `os-19`.
    - Private repo files (`automation/README.md`, `tools/package-site.cjs`, `docs/STUDIO-REVIEW.md`, `package.json`, `tests/browser.cjs`) return `404`.
- **Route-scoped `vercel.json` CSP enforcement** verified in Chromium on both source (`lesson-integration-browser.cjs`) and `dist/` (`production-browser.cjs`) across strict core routes (`index.html`, `subject.html?id=database-systems`, `study/db/lesson.html?lecture=2`, `study/cg/index.html`, `education-preview/os/index.html`) and legacy study routes (`study/arch/chapter-7.html`, `study/db/chapter-1.html?raw=1`, `study/ds/lecture-2.html`, `study/cg/chapter-2.html`), including lazy practice loading under `script-src 'self'`: **`0` `securitypolicyviolation` events**, `0` console errors, `0` page errors.

## Verification Command Results

| Command | Result | Observed Scope |
|---|---|---|
| `npm run lint` | PASS (`0` errors, `0` warnings) | `eslint js tests tools/*.cjs *.cjs --max-warnings=0` |
| `npm test` | PASS (`165/165` across `6` suites) | Node unit/contract/preservation/storage/backup/policy suites |
| `node tests/lesson-integration-browser.cjs` | PASS (`6/6` scenarios) | 42 routes x 3 themes @ `320px`, DB `13`/`62`/`166`, legacy aliases, interactive DS/CG/Arch/OS, `#13` backup, CSP |
| `npm run test:production` | PASS (`162` checks) | `npm run package` + `dist/` `/` & `/Sem2_portal/`, `db-lesson` bundle, lazy/minified data, 42 routes @ `320px` x 3 themes, 404 boundary, CSP |
| `node tools/check-syntax.cjs` | PASS | `138` JS files checked |
| `node tools/check-data.cjs` | PASS | `0` errors; `0` unchanged timetable records |
| `node tools/check-lesson-content.cjs` | PASS | `62` images, `7+6` blocks, `30+32` slides, `166` authored DB questions |

## Remaining Conditions for Issue `#15` (`WP-09` / `WP-10`)

- **Not run in this WP-08 local Chromium pass:** cross-engine `npm run test:study` matrix (`msedge`, `firefox`, `webkit`), full-order `npm run verify`, real-device/screen-reader manual check, 5-student pilot, and live deployed host parity checks (`sem2portall.vercel.app` / GitHub Pages). Those remain tracked under `#15` (`WP-09` and maintainer release acceptance `WP-10`).
- **Scope boundaries respected:** no production deploy, no merge, no content modification, and no edits outside the 4 locked paths.
