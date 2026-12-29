# Kernal

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Arabic-speaking second-year Artificial Intelligence students at Zagazig University, on phones and computers.

## Product Purpose

One place to study six courses: the doctors' files, explanations slide by slide, videos, summaries, quizzes and past exams, and the timetable of the student's own group and section.

## Operating Context

First term of the second year. Groups B1 to B3 and sections 1 to 12. The interface is in Arabic, with the English terms that the lectures and exams use. There are no accounts: progress, answers and settings stay in the student's browser and can be moved with a backup file.

## Capabilities and Constraints

A static site of HTML, CSS and plain JavaScript, published from the `main` branch with GitHub Pages. Lecture files and videos live on Google Drive and YouTube, so their availability depends on their owners. The WhatsApp automation is a separate project in `automation/`.

## Brand Commitments

The name Kernal with its K mark, the Egyptian Arabic voice of the explanations, and the names of the people who made it.

## Evidence on Hand

`docs/ARCHITECTURE.md`, `docs/ADDING-CONTENT.md`, `DESIGN.md`, and the tests in `tests/`.

## Product Principles

- Real course content comes first; the interface stays out of its way.
- Explanations, questions and answers never change by accident.
- What a student saved is never lost or renamed.
- Nothing is invented: no progress, date, file or exam that does not exist.
