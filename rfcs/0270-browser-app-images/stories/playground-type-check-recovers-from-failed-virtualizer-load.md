---
title: "Playground type checking stays broken after one failed virtualizer load"
status: done
updated: 2026-12-14
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11440
claim: "2026-12-14T19:15:28Z"
assignee: "playground-type-check-recovers-from-failed-virtualizer-load"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/src/host/type-check.ts:12` starts `import("./model-types/virtualizer.ts")` once, at module level, and `typeProblems` (`:259`) awaits that same promise. If the one fetch fails, the promise stays rejected, so every later type check in the tab should fail too, until a reload (read from the code, not reproduced on its own).

Seen once on a local chromium smoke for trails#11406: `[pageerror] Failed to fetch dynamically imported module: …/src/host/model-types/virtualizer.ts`, then `#problems` stayed visible for 30s at `scripts/smoke.mjs:531` after the type error was fixed. An unchanged rerun passed, and so did CI. Why the fetch failed is not known. No Rails counterpart: the playground is trails-only.

## Acceptance criteria

- [ ] A failed load of the virtualizer is retried by a later type check, and the next successful check clears stale warnings. A browser may cache a failed module fetch by URL, so check that the retry really fetches again in chromium, firefox and webkit.
- [ ] The rejection is handled where it is awaited, with no unhandled page error.
- [ ] A smoke step or test that fails the first `virtualizer` request goes red on the current code and green after the fix.
