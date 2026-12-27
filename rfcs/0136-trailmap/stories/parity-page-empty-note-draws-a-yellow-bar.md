---
title: "The parity page's empty note draws no yellow bar"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`/graphs/parity` shows an empty yellow bar between the package chips and the chart. It is `<div class="note" id="note"></div>` (`app/views/parity-graphs/_cards.html.tse:13`), which `parity-draw.js` (`:723`, `:747`, `:821`) fills only when it has something to say. ringo's `.note` (`app/assets/stylesheets/parity.css:61`) is plain muted text, but `parity-page.css` puts that sheet in a layer under `application.css`, whose own `.note` (`:540`) is a yellow callout with a border and padding. The screenshot in trailmap#299 shows it.

## Acceptance criteria

- [ ] An empty `#note` on `/graphs/parity` draws no box, and a message in it is still shown.
- [ ] The vendored `parity.css` and `parity-draw.js` are unchanged.
- [ ] The Rails twin matches, with a screenshot of both at 1280px and 390px.
