---
title: "The smoke's async-context overlap guard covers the phone and no-OPFS contexts"
status: done
updated: 2026-12-09
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11308
claim: "2026-12-09T20:40:46Z"
assignee: "smoke-overlap-guard-covers-phone-and-no-opfs-contexts"
blocked-by: null
closed-reason: null
---

## Context

trails#11294 added an overlap guard to `packages/website/playground/scripts/smoke.mjs`: `context.exposeFunction("smokeOverlap", …)` plus a `context.addInitScript` that listens for the runtime iframe's `console` messages to the host and records any containing "Overlapping async context scopes"; the smoke fails at its end if one was recorded. The guard is installed on the main browser context only. The smoke also opens three other contexts with `browser.newContext()`: `phone` (the phone-width boot), `noOpfs` (the sql.js in-memory boot, the one storage mode where `serially` in `packages/browser-runtime/lib/main.ts` exports the database after each turn) and `bare` (no working service worker). A boot in those contexts that logs the overlap error is not seen by the guard.

## Acceptance criteria

- [ ] The overlap guard is installed on every context the smoke boots an app in (`phone`, `noOpfs`), through one function that takes a context, not a copy per context.
- [ ] A probe that logs the error from the runtime iframe in the `noOpfs` context is recorded (check once by hand; do not ship the probe).
- [ ] The Playground smoke stays green on chromium, firefox and webkit.
