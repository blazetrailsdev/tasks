---
title: "Playground smoke's greeting wait allows for two boots"
status: in-progress
updated: 2026-12-28
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11992
claim: "2026-12-28T19:08:15Z"
assignee: "playground-delete-file-undo-toast"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/scripts/smoke.mjs`, the module reload section (line 754 on main), runs
`await see(".greeting", "first greeting")` straight after creating `smoke-helper.ts` and editing
`posts-controller.ts` and `index.html.tse`. `see` allows 30 s, but the wait can cover two app boots:
the one already running, then the restart queued behind it ("waiting for the current start to
finish before restarting").

While checking trails#11796, four Firefox runs of a `DIST` build all timed out there, with eight
full smokes running at once on one 24-thread machine. Runs at lower concurrency passed. An unloaded
boot takes about 4 s there; under heavy load, boots took 20 s or more.

Neighbouring steps wait for `#status` to read `Running` with a 60 s limit before they call `see`.

## Acceptance criteria

- The step waits for the restart that carries its edits to finish before it looks for `.greeting`,
  with a limit that allows for two boots.
- The full smoke still passes in Firefox and Chromium.
