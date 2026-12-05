---
title: "/audits: the Fullscreen toggle covers the first line of the open report"
status: done
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trailmap#248
claim: "2026-12-05T03:11:20Z"
assignee: "audits-fullscreen-toggle-covers-frame-text"
blocked-by: null
closed-reason: null
---

## Context

Seen in trailmap#239's screenshot (`screenshots/pr-239/audits-missing-html.png`): on `/audits/<id>`, the "Fullscreen" toggle (`app/assets/javascripts/audits.js`) is absolutely placed over the report frame's top-right corner, and covers the end of the report's first line. In that shot it sits over "its file is missing." of the missing-file 404 text. A rendered report whose first line runs to the right edge is covered the same way.

## Acceptance criteria

- The toggle no longer covers report text at 1400px or 390px: give it its own row above the frame, or pad the frame's top.
- Same change in the Rails twin's audits view. Screenshots of both widths are in the PR.
