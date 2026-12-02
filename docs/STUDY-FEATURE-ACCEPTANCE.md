# Study Feature Release Acceptance Record (Issue #15 / WP-09)

- **Issue:** `#15` (`[Study 11] Verify the integrated current study release across surfaces, browsers and student tasks`)
- **Defect Ledger:** `DL-017` (cross-browser verification oracle, telemetry, BFCache/integration test, and release documentation) + `DL-003` (live host status handoff to `WP-10`)
- **Base Revision:** `50507ad83ecb0883f68248502fe93c930c37f08a`
- **Machine-Readable Matrix:** [`docs/study-feature-evidence/release-matrix.json`](study-feature-evidence/release-matrix.json)

---

## 1. Cross-Browser Study Suite & Runner Hardening

`tests/study-features-browser.cjs` and `tests/study-features/integration.cjs` were hardened and expanded with:
- Fail-fast non-zero exit on invalid `PORTAL_STUDY_ENGINE` (no silent fallback to Chromium).
- Explicit engine launch rules: `msedge` passes `channel: 'msedge'`; `firefox` and `webkit` NEVER receive a `channel` option or Chromium-only launch flags.
- Fail-fast non-zero exit when `PORTAL_TEST_FILTER` / `PORTAL_STUDY_FILTER` matches `0` scenarios.
- Complete static-server `MIME_TYPES` map (including `.svg`, `.woff2`, `.woff`, `.ttf`, `.ico`, `.webmanifest`, `.json`, `.webp`, `.jpg`), stale `study-*.png` purge before runs, and structured JSON result output (`study-features-results.json` and `study-features-<engine>-results.json`).
- End-to-end integration + BFCache / Back-navigation coverage in `tests/study-features/integration.cjs`:
  - `integration-cold-start-search-lesson-answer-reload-complete-backup-profile`
  - `integration-bfcache-and-back-navigation-progress-resume` (`page.goBack()` + `pagehide` -> cross-tab progress update -> `pageshow { persisted: true }`)
  - `integration-db-workspace-and-narrow-reflow-no-overflow` (`640px` 200%-zoom equivalent and `360px` mobile reflow)

### Engine Verification Status (Honest Local vs CI Split)

| Engine | Local Status | Browser Version | Result | CI Workflow Status |
|---|---|---|---|---|
| `chromium` | **PASS** | `151.0.7922.34` | `46 / 46` scenarios passed | Configured in `.github/workflows/portal-quality.yml` (`study-matrix` + `quality`) |
| `msedge` | **PASS** | `158.0.4370.45` | `46 / 46` scenarios passed | Configured in `.github/workflows/portal-quality.yml` (`study-matrix`) |
| `firefox` | **NOT RUN** | — | Binary not installed locally (`firefox-1538` missing) | Configured in `.github/workflows/portal-quality.yml` (`study-matrix`) |
| `webkit` | **NOT RUN** | — | Binary not installed locally (`webkit-2336` missing) | Configured in `.github/workflows/portal-quality.yml` (`study-matrix`) |

### Runner Negative Gate Checks (Observed)

- `PORTAL_STUDY_ENGINE=invalid node tests/study-features-browser.cjs` -> exited `1` (`Error: invalid PORTAL_STUDY_ENGINE "invalid"`).
- `PORTAL_TEST_FILTER=nonexistent node tests/study-features-browser.cjs` -> exited `1` (`0/0 study feature scenarios passed`, `matched 0 scenarios`).

---

## 2. Controlled Performance & Guard Telemetry (`tools/measure-study-performance.cjs`)

Measured locally across 3 cold runs + 3 warm runs per surface with external `https://` requests blocked:

### Chromium (`151.0.7922.34`)

| Surface | Cold Reqs | Cold Transfer / Decoded (KB) | Cold DCL / Load (ms) | Warm DCL / Load (ms) | DOM Nodes | Overflow (`1440 / 640 / 390 / 320` px) |
|---|---:|---:|---:|---:|---:|---|
| `index.html` | 45 | 878.84 / 865.66 | 129.1 / 144.7 | 118.2 / 121.0 | 1,350 | `0 / 0 / 0 / 0` |
| `subject.html?id=database-systems` | 55 | 1137.77 / 1121.65 | 165.2 / 176.9 | 161.9 / 178.9 | 2,435 | `0 / 0 / 0 / 0` |
| `study/db/lesson.html?lecture=2` | 36 | 1057.12 / 1046.58 | 60.3 / 308.4 | 63.4 / 349.2 | 5,525 | `0 / 0 / 0 / 0` |
| `study/ds/lecture-2.html` | 17 | 742.35 / 737.37 | 256.3 / 407.4 | 300.1 / 446.9 | 4,049 | `0 / 0 / 0 / 0` |

- **Interaction Timings (Chromium):** Library open `129.3 ms`, Search (`IS211`) `39.93 ms`, Backup modal open `144.39 ms`, Reader open `116.91 ms`, Quiz tab open `59.53 ms`.
- **Guards:** `lazyLibraryInitialRows: 0`, `lazyExplanationsOnSubjectBoot: false`, `lazyExplanationsBeforeOpen: false`, `externalRequestsBlocked: 0`, `pageErrors: []`.

### Microsoft Edge (`158.0.4370.45`)

| Surface | Cold Reqs | Cold Transfer / Decoded (KB) | Cold DCL / Load (ms) | Warm DCL / Load (ms) | DOM Nodes | Overflow (`1440 / 640 / 390 / 320` px) |
|---|---:|---:|---:|---:|---:|---|
| `index.html` | 46 | 878.84 / 865.66 | 1088.2 / 1115.1 | 138.2 / 156.5 | 1,350 | `0 / 0 / 0 / 0` |
| `subject.html?id=database-systems` | 56 | 1137.77 / 1121.65 | 1209.8 / 1231.3 | 237.8 / 257.0 | 2,435 | `0 / 0 / 0 / 0` |
| `study/db/lesson.html?lecture=2` | 36 | 1057.12 / 1046.58 | 1032.8 / 1399.8 | 89.1 / 461.6 | 5,525 | `0 / 0 / 0 / 0` |
| `study/ds/lecture-2.html` | 18 | 742.35 / 737.37 | 1277.5 / 1430.8 | 304.3 / 379.1 | 4,049 | `0 / 0 / 0 / 0` |

- **Interaction Timings (Edge):** Library open `97.45 ms`, Search (`IS211`) `55.31 ms`, Backup modal open `85.94 ms`, Reader open `137.15 ms`, Quiz tab open `67.21 ms`.
- **Guards:** `lazyLibraryInitialRows: 0`, `lazyExplanationsOnSubjectBoot: false`, `lazyExplanationsBeforeOpen: false`, `externalRequestsBlocked: 0`, `pageErrors: []`.

---

## 3. Live Hosting & Release Parity Status (`WP-10` Maintainer Action Required)

- `https://sem2portall.vercel.app/` — **Broken (`HTTP 404 DEPLOYMENT_NOT_FOUND`)** as audited in `DL-003`. Requires maintainer domain/project reconciliation in `WP-10`.
- `https://kernal-study-portal.vercel.app/` — **Stale** (serves an older build missing recent study-shell and DB lesson updates). Requires an authorized production deploy + post-release `PORTAL_RELEASE_URL=... node tests/production-browser.cjs` verification in `WP-10`.
- `https://ahm-333.github.io/Sem2_portal/` — `/Sem2_portal/` subpath routes verified locally against source; live parity requires PR merge to `main`.

---

## 4. Remaining Human Pilot & Maintainer Checklist for `#15` (`WP-10`)

- [ ] Execute `.github/workflows/portal-quality.yml` `study-matrix` on GitHub Actions to verify `firefox` and `webkit` in Linux CI alongside `chromium` and `msedge`.
- [ ] Run one real-phone sample test against live Google Drive and YouTube links using actual student accounts.
- [ ] Conduct five-student pilot tasks (find specified source, resume after leaving, explain completed vs remaining; target `>= 4/5` unaided) and record actual outcomes on `#15`.
- [ ] Complete manual screen-reader navigation pass (NVDA/VoiceOver) across home library, course atlas, study modal, and backup dialogs.
- [ ] Reconcile production Vercel deployment (`sem2portall.vercel.app` / `kernal-study-portal.vercel.app`) and run live `PORTAL_RELEASE_URL` verification + rollback check (`WP-10`).
