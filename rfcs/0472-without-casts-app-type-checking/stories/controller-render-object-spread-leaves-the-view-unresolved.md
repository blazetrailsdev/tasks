---
title: "A controller render that spreads an object leaves its view unresolved"
status: blocked
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: "2026-12-30T03:45:51Z"
assignee: "actionview-and-actioncable-logger-slots-are-typed"
blocked-by: "Waits on trails#12050, still open: it adds the code this story changes (passesTemplateLocals in trails-tsc build-views.ts)."
closed-reason: null
---

## Context

`passesTemplateLocals` (`packages/trails-tsc/lib/build-views.ts`) decides from a controller render's checked type whether it may pass locals the scan can't read. TypeScript types `{ action, ...(o as object) }` as `{ action: string }`, so `this.render({ action, ...(o as object) })` reads as passing no locals, and `posts/show` keeps typing its unknown names `never`.

Rails merges whatever the hash holds into the render options (`vendor/rails/v8.1.4.1/actionview/lib/action_view/rendering.rb:153-176`), so `o` can carry `locals:`. Found in the review of trails#12050 (finding G).

Converged shape: check each spread's own expression in an object literal as well as the whole literal.

## Acceptance criteria

- `this.render({ action, ...(o as object) })` leaves the template unresolved. `this.render({ ...{ plain: "x" }, status: 404 })` still leaves it strict.
- Both are cases in `packages/trails-tsc/test/build-views.test.ts`.
