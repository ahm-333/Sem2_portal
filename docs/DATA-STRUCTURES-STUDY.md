# CS200 · Data Structures, AI track (2026/27)

Start in the normal portal: `subject.html?id=data-structure&tab=files`. The guide lives above the lecture files and uses the **same renderer** as Computer Graphics. Each of its three six-step pathways links to live tabs and survives a reload.

## What is actually included

| Official lecture | Content to study | Slides in the public portal PDF |
|---|---|---:|
| 0 | Course overview (not an extra teaching unit) | external file |
| 1 | Data structures/ADT, arrays and C++ templates | 53 |
| 2 | Singly linked lists, insert/delete/traverse | 40 |
| 3 | Recursive call/return and stopping conditions | 41 |
| 4 | Stack; array and linked implementations | 36 |
| 5 | Queue, circular queue and priority queue/STL | 101 |
| 6 | Trees, binary trees, BSTs and traversals | 68 |
| 7 | Graphs, direction/degrees and representations | 34 |
| 8 | Sequential search, binary search, search in a BST | 25 |
| 9 | Insertion, selection and bubble sort | 52 |

These ten files account for all topics announced for the final. The nine teaching PDFs were already in the public project. Eight match the current cohort copies byte-for-byte; Lecture 7 has a different cover, but the teaching text and page sequence agree. Stable legacy catalog IDs are **not** renumbered when display order differs. Hashing and other extra algorithms in old materials do not expand the announced requirements.

The reader pairs each of 450 source pages with its own Egyptian-Arabic cue and short English heading, plus 78 grouped notes and self-checks verified against the current course. The reader serves the visible slide, not 450 slides at startup. The slide images total about 11.6 MB across the entire course; unopened lectures do not load their images. The single-slide, read-all, notebook, reading themes, full-screen zoom, print and practice engines are shared with Graphics. The DS labs use original numeric state diagrams; traversal/BFS/DFS enrichment is marked supplementary. The revision checklist is a student's own declaration, separate from a graded portal completion.

## Assessment provenance

- **4 distinct finals:** 2021 (Q1–50 T/F; Q51–60 MCQ), 2022 model E (70 MCQ), 2023 model 4 (80 MCQ), 2025/26 (five main questions, 60 marks; Q1 MCQ **20 marks**, Q2–5 **10 marks each**).
- **2 midterms + 1 undated quiz** have separate filters and never inflate a final-frequency numerator or denominator.
- The study bank has **263 individually referenced rewrites + 16 original drills**: 238 final items/subparts, 17 midterm items/subparts and 8 quiz items/subparts. These are not 263 whole numbered questions, facsimiles or official solutions. Suggested answers and ambiguities are explicitly noted.
- On the newest scanned paper, question 16’s stem is visible but its choices and some subsequent MCQs are cut off. They are not supplied or counted. Source types describe the historic format; options are not guessed. Only unambiguous, independently reworded binary questions use interactive yes/no. Written rehearsals are self-marked.
- The native review dashboard offers 19 worked, traceable examples, browse/search of 263 historical cards, 15 independently sourced family counts, and a printable booklet. The complete filterable bank also includes the 16 extra drills.
- Separate chapter quizzes add **54 original question/answer explanations** across nine units. These are not reported as past-exam evidence.
- Referring to an exam question alongside a lecture does not imply the exact slide appeared on the exam. Frequencies are observed in the four finals, never predictions. Dijkstra is a previous graph application, **not** an explicitly announced independent requirement.
- PDFs and grades from private Drive are not uploaded. No student identities or private folder indexes are part of the test corpus.

## Known corrections in source explanations

Sequential linear-search failure is returned only after the full loop. BST lookup goes down one ordered branch; traversing both is ordinary tree search. `std::queue` uses `front()`, not `top()`. Conventional selection sort scans for the minimum then swaps at most once per outer pass. Notes distinguish the source variant. For multiple-choice questions with ambiguous or equivalent options the bank explains, rather than presenting a speculative official key.

## Native screen comparison

![Actual Graphics production reader next to the Data Structures native reader at the same desktop viewport; examples show queue page 84 and BST page 58.](study-feature-evidence/ds-native-reader.png)

## Verification

- Run `npm run build && npm run check && npm run validate && npm run lint && npm test`.
- Run `node tests/ds-final-browser.cjs` for the actual homepage-to-subject workflow, or package first and set `PORTAL_STATIC_DIR=dist` to verify the production build. Tests also cover quiz vs manual completion, a real filtered booklet, cleared filters, storage and accessible mobile layout.
- The unique source IDs and coverage map are in `study/ds/source-cards.js`, `study/ds/final-evidence.js` and `study/ds/slide-notes.js`. There is no network or model call required to study.
