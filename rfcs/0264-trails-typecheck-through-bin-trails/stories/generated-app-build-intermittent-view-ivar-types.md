---
title: "trails build in a generated app intermittently loses view ivar types"
status: claimed
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-12-02T04:56:39Z"
assignee: "generated-app-build-intermittent-view-ivar-types"
blocked-by: null
closed-reason: null
---

## Context

While fixing trails#10976's Generated App Tests, one local run of `scripts/generated-app-smoke.sh` failed at `pnpm build` (`trails build && cp -R bin dist/`). Every scaffolded view reported `error TS2339: Property 'post' does not exist on type 'View'` (`app/views/posts/*.html.tse`).

Running `trails build` again in the same generated app, including from a clean `.trails`, passed. Two later full runs of the script passed as well. The in-place typed shims (`.trails/views/posts/show.html.tse.ts`) did declare `"post"` on `View` afterwards.

The cause was not found. Candidates:

- stale `.d.ts` shims from an earlier step (`vitest run` or the `prepare` views build) being read before the typed in-place build (`buildViews({ inPlace: true, types: true })`, `packages/trails-tsc/lib/build-views.ts`) rewrote them;
- the order of the bind passes against the booted application in `buildAutoload` (`packages/trails-tsc/lib/build-autoload.ts`).

## Acceptance criteria

- [ ] Reproduce the failure, for example by running the smoke script's steps up to `pnpm build` in a loop, and name the step that leaves the stale state.
- [ ] Fix it so `trails build` is deterministic after any earlier generator or test step.
- [ ] Add a regression test that fails before the fix.
