---
title: "Console prints the last expression's value and keeps top-level declarations"
status: in-progress
updated: 2026-12-07
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11227
claim: "2026-12-07T14:24:22Z"
assignee: "fallback-turn-blocking-waits-release-children"
blocked-by: null
closed-reason: null
---

## Context

Reported in the 2026-12-06 hands-on review of <https://blazetrails.dev/playground/> (new app "Trailhead" from the empty starter, scaffold + model generators, edits, console, Database tab, reload). `const t = new Trail({...}); [await t.save(), t.errors.fullMessages]` printed `undefined` (the last expression's value should print, as Node's REPL does); the next input `t.errors.fullMessages` raised `ReferenceError: t is not defined`. Top-level `const`/`let` should persist between inputs as in browser devtools. Console: `#repl-input` in `packages/website/playground/index.html`, evaluation in `packages/website/playground/src/runtime.ts` / `src/host/main.ts`. Related: `console-serializes-awaited-piped-lines`, `trails-console-evaluates-in-a-separate-realm`.

## Acceptance criteria

- [ ] Multi-statement input prints the value of the last expression statement (awaited)
- [ ] Top-level `const`/`let`/`function`/`class` declarations persist across inputs
- [ ] Smoke runs the two inputs above and asserts the output
