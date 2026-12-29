# Format of an Operating Systems unit

Each unit is one file, `education-preview/os/units/os-NN.js`. It assigns `window.OSPilotLesson` in the browser and exports the same plain object with `module.exports` in Node. The list of units is `education-preview/os/course-catalog.js`. `tests/unit/os-course.test.cjs` checks everything below.

Fields: `id`, `version`, `guideVersion`, `courseId`, `lectureId` (string), `title`, `subtitle`, `sources`, `concepts`, `historicalItems`, `essayReferences`, `questions`, `glossary`, `visualizations`.

- **Sources** use `current-ch1`, `current-ch2` or `current-ch3` with the exact Drive id and raw hash. `sourceRefs: [{sourceId, slides: [...]}]` names exact pages. Every page of the unit needs a concept that explains it.
- **Concept:** a stable id that starts with the unit's id, English `title`, Egyptian `eyebrow`, short English `summary`, Egyptian `paragraphs` (with `<bdi lang="en">` around English terms) and `sourceRefs`; optional `terms`, `roles`, `clarification`, `comparison`.
- **Question:** stable ids for the question and its options, `type` (`mcq` or `true-false`), `placement` (a concept id or `mixed`), `objective`, `prerequisites` (concept ids of the unit), English prompt and options, one `correctOptionId`, Egyptian `feedback` for every option, `sourceRefs`, and `provenance: {kind: 'new'}` unless an old exam item was actually checked. Both types occur in every unit.
- **Glossary entry:** stable id, English `term`, Arabic `translation`, short English `definition`, Egyptian `explanation`, `sourceRefs`, and `kind` (`source-concept` or `prerequisite`).

## Drawings

At least one in every unit: `{id, conceptId, title, description, legend, sourceRefs, svg, steps}`.

- `legend` names actors, arrows, direction and boundaries, and every assumption.
- `svg` is a complete static drawing with a `viewBox` (about 760 × 400), labels of 18 to 22px and groups marked `<g data-node="name">`. No scripts, events, `foreignObject`, animation or outside files. It shows the actual mechanism, not decoration.
- `steps: [{id, title, detail, focus: ['name', ...]}]` is a valid order or comparison. `focus` names groups of the drawing. The page adds the buttons, the motion and the plain list of steps.

## After a change

Set `reviewed: false` for the unit in `course-catalog.js`. After a second reader has compared the text with the slides, set it back and store the new SHA-256 of the file (with LF line endings) as `normalizedSha256` in `education-preview/os/review-record.json`.
