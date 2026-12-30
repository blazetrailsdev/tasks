---
title: "trailmap drops its test-help wrapper and converts story-pages"
status: blocked
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-30T03:45:51Z"
assignee: "actionview-and-actioncable-logger-slots-are-typed"
blocked-by: "Waits on trails#12050 and trails#12060 merging, then on trailmap installing a trails release that carries both."
closed-reason: null
---

## Context

Two halves of RFC 0472 stories can only finish in trailmap, after it installs the release that carries this repo's side:

- `packages/trailties/lib/test-help.ts` now declares `skipTransactionalTestsForDatabase` and `useTransactionalTestsForDatabase` on `TestCase`, so trailmap's `withoutTransactionalTestsFor` wrapper is no longer needed.
- `packages/trails-tsc/lib/build-views.ts` (`passesTemplateLocals`) leaves a view unresolved when a controller render may pass it locals the scan cannot read, and `packages/actionview/lib/base.ts` types the select, date and translation helpers. trailmap's story-pages and dashboard conversion (branch `trailmap-story-pages-instance-assigns`, commit a5ee806) was blocked on both.

## Acceptance criteria

- `withoutTransactionalTestsFor` is deleted and `test/test-helper.ts` calls `TestCase.skipTransactionalTestsForDatabase("stats")` directly.
- With the branch above rebased, `NODE_ENV=test pnpm exec trails-tsc-views build --views app/views && NODE_ENV=test pnpm build --noEmit` passes in trailmap; anything still typed `never` is filed with the view and the render that feeds it.
