---
title: "Reset files clears the pending autorun restart, so boots never overlap"
status: in-progress
updated: 2026-12-08
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11255
claim: "2026-12-08T11:49:55Z"
assignee: "error-page-template-line-on-non-v8-stacks"
blocked-by: null
closed-reason: null
---

## Context

Playground smoke (chromium) on trails#11240 (run 47907331949) failed once with
"Overlapping async context scopes are not supported without AsyncLocalStorage or AsyncContext"
at `/config/environment.ts:3`, and passed on rerun. The smoke step (`packages/website/playground/scripts/smoke.mjs`,
bookshelf "Reset files") types an edit with autorun on, so `edited()` in
`packages/website/playground/src/host/main.ts` arms the 800ms `restartTimer`; `resetFiles()` then calls
`restart()` without `clearTimeout(restartTimer)`, so two boots ("run 2", "run 3") start back to back and overlap.

## Acceptance criteria

- [ ] `restart()` (or every caller that restarts outside the timer) clears the pending `restartTimer`, so one action boots once
- [ ] Two back-to-back boots cannot overlap in the runtime (the second waits for or cancels the first)
- [ ] Smoke's Reset files step passes reliably
