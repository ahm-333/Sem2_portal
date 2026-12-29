---
name: "Kernal"
description: "A calm Arabic study portal: deep teal on pale mint by day, apricot on plum at night, olive green on warm paper for reading."
colors:
  light-canvas: "#edf6f3"
  light-paper: "#fcfffd"
  light-title: "#102f34"
  light-copy: "#2f5055"
  light-muted: "#506d70"
  light-main: "#006d69"
  light-second: "#e7a024"
  light-marker: "#ffe4a0"
  dark-canvas: "#18131f"
  dark-paper: "#251e2f"
  dark-title: "#fcf6f1"
  dark-copy: "#e0d5e4"
  dark-muted: "#beb1c9"
  dark-main: "#f1b995"
  dark-second: "#b897db"
  dark-marker: "#624531"
  reading-canvas: "#f5f0e2"
  reading-paper: "#fffdf5"
  reading-title: "#243c30"
  reading-copy: "#33473a"
  reading-muted: "#55654e"
  reading-main: "#476333"
  reading-second: "#c18349"
  reading-marker: "#f4d994"
typography:
  interface:
    fontFamily: "Alexandria, Tahoma, Arial, sans-serif"
  notebook:
    fontFamily: "Patrick Hand, Playpen Sans Arabic"
  code:
    fontFamily: "ui-monospace, Consolas, monospace"
---

# Design

## Character

Quiet surfaces, thin lines and one accent. A student opens the site to find a lecture or to study, so the content is the loudest thing on every screen. A course card shows what a file is and one button; everything else waits until the card is opened. Motion is short and never carries information; whoever prefers less motion gets none.

The home page has the only decoration: a notebook, and a pass for each course, punched at its sides like a ticket, with the drawing of its subject above and the number of its lectures on the stub.

## Three modes

| Mode | Look | Set by |
|---|---|---|
| Light (default) | Deep teal on pale mint, amber as the second colour | `data-theme="light"` on `<html>` |
| Dark | Apricot on plum, lilac as the second colour | `data-theme="dark"` |
| Reading | Olive green on warm paper, bronze as the second colour | `data-theme="reading"` |

One button steps through them. `js/shared/theme.js` sets the mode before the page is drawn, remembers it and passes it to the other open tabs.

All colours start in `css/palette.css`, which every page loads: change a colour there and the whole site follows. The first colour is for what can be pressed and for where the student is; the second one marks examples and small signs; the marker lies behind the words that the author of an explanation stressed. A rule never holds a colour of its own when the palette has one for it. The portal and the study pages give the palette their own names:

| Portal (`css/portal/base.css`) | Study pages (`css/study-theme.css`) | For |
|---|---|---|
| `--bg`, `--surface`, `--soft` | `--k-page`, `--k-paper`, `--k-well` | Page, cards, quiet parts |
| `--ink`, `--sub`, `--muted` | `--k-ink`, `--k-sub`, `--k-muted` | Text, secondary text, small notes |
| `--accent`, `--on-accent`, `--accent-tint` | `--k-accent`, `--k-on`, `--k-tint` | The one accent, text on it, its tint |
| `--kn-mark`, `--kn-strong`, `--kn-markwash` | `--k-fig` | The mark of the chosen tab, day or course |
| `--line`, `--hair` | `--k-line`, `--k-strong` | Borders |
| `--kn-good`, `--caution`, `--negative` | `--k-good`, `--k-caution`, `--k-bad` | Right, caution, wrong |
| `--focus`, `--kn-focus` | `--k-focus` | Keyboard focus |

A course also has four colours of its own (`colours` in `js/data/course-settings.js`). Everything inside an element with the class `tinted` reads them as `--tone`, `--wash` and `--tint`, already fitted to the mode.

## Text

- Arabic runs from right to left. English terms, code and formulas keep their own direction with `lang="en"`, `dir="ltr"` or `<bdi>`.
- Alexandria everywhere; the notebook sheets use handwriting. All fonts are files of the site.
- The A− and A+ buttons enlarge what is read, not the controls around it.

## Layout

- Pages are up to 1192px wide, with 16px at the sides on a phone and up to 84px on a large screen. A lesson shows the slide on the right and its explanation on the left, and puts them under each other on a phone.
- The widths where something changes are the same in all stylesheets: 1200, 1050, 1000, 840, 700, 545, 370 and 355px. 320px is the narrowest supported width.
- The top bar is 66px high, and 59px on a phone. On the study and timetable pages of a phone the navigation stands at the bottom, within reach of the thumb.
- Buttons and options are 38px high or more.

## Printing

Every lesson, quiz, summary, guide, course tab and the whole timetable have a printed form in light colours, without controls, with answers included and tables beside their drawings. Printing starts from the button on the page.

## Accessibility

- Text has a contrast of at least 4.5:1 and large text 3:1, in all three modes.
- A right or wrong answer is shown by a sign and by words, not only by colour.
- Every window keeps the keyboard inside while it is open, closes with Escape and gives the focus back.
