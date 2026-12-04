---
title: "dashboard e2e covers the prompt fold, the ISO Enter notch and the maximize scroll lock in Chrome"
status: draft
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#245 added three behaviours that only a real browser can prove. Its tests are happy-dom unit tests plus a manual Chrome check:

- `app/assets/javascripts/term-input.js` `placePrompt` / `positionPrompt` place the prompt using `offsetTop`/`clientHeight`. happy-dom has no layout, so the unit tests stub every size.
- `app/assets/stylesheets/application.css` locks scroll with `html:has(.term.term-max)`. happy-dom's `:has` matches even with no maximized terminal (checked while working on #245), so `test/assets/terminal-css.test.ts` only checks that the rule text is there. The release was checked once by hand over CDP (`overflow` hidden → visible after removing the `.term`).
- The ISO Enter's `clip-path` lets clicks in its notch through to Right. That relies on hit-testing honouring `clip-path`, and nothing tests it.

`scripts/dashboard-e2e.ts` already drives Chrome over CDP against a stub ringo (screen `/pane/11/`), so these belong there.

## Acceptance criteria

- With the empty-box screen (`>` line between `─` rules), the `.term` gets `term-inline`, and the prompt's `getBoundingClientRect().top` is within 2px of the hidden `.term-line-input-first`'s top.
- With a screen whose box holds non-dim text, the `.term` has no `term-inline`, and that text's line is visible (`offsetHeight > 0`).
- Clicking maximize sets `getComputedStyle(document.documentElement).overflow` to `hidden`. When the row's session leaves `/sessions`, so the morph drops the maximized `.term`, it goes back to `visible`.
- `document.elementFromPoint` at the centre of the Enter notch (Right's right half) returns the Right button, and clicking there sends `Right`, not `Enter`.
