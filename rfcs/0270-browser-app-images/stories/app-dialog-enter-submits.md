---
title: "app-dialog-enter-submits"
status: in-progress
updated: 2026-12-05
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11162
claim: "2026-12-05T18:24:20Z"
assignee: "app-dialog-enter-submits"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/index.html`'s `#app-dialog` (New app / Duplicate) lists `<button value="cancel" formnovalidate>` before the `ok` button. Enter in the name input submits the form with its default button, the first submit button in tree order, so the dialog closes with `returnValue` "cancel" and creates nothing. trails#11145 fixed the same bug in `#path-dialog` with a keydown handler that calls `requestSubmit` on the ok button and skips `e.isComposing`.

## Acceptance criteria

- [ ] Enter in `#app-dialog`'s name input creates or duplicates the app (and not during IME composition)
- [ ] `scripts/smoke.mjs` covers it by pressing Enter in one New app step
