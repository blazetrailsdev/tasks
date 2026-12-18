---
title: "release-run-page-renders-terminal-output-cleanly"
status: done
updated: 2026-12-18
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 60
pr: trailmap#279
claim: "2026-12-18T18:30:15Z"
assignee: "release-run-page-renders-terminal-output-cleanly"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin (`app/models/release.ts`).

## Context

Step logs on alpha0.14's run page:

- npm's braille spinner frames fill a whole line (`⠙⠹⠸⠼…`).
- git's `\r` progress redraws render as one run-on line ("Compressing objects: 0% (1/175)Compressing objects: 1% …").
- Long lines are cut off at the box edge with no wrap and no scroll hint.
- The Release PR step's log is a large empty panel holding one line: the `::release-pr` marker itself.
- `MARKER` (`app/models/release.ts:243`) is anchored at `^`. Bootstrap's `::release-step bootstrap ok` was glued to the end of npm's spinner line, so the page missed it and drew a successful Bootstrap as **failed**. ringo now prints each marker after a newline (btwebooks `ac35202`), but the parser should not depend on that.

## Acceptance criteria

- `\r`-overwritten segments collapse to the last one, spinner-only frames are dropped, and ANSI and OSC sequences are stripped.
- Marker lines (`::release-*`) are parsed wherever they appear in a line, and are never shown in a step's log.
- Long lines wrap in the step log.
- A step whose log is empty after filtering shows no log panel.
- There are fixtures from the alpha0.14 pane log, covering the glued marker, spinner frames and git progress, in both apps.
