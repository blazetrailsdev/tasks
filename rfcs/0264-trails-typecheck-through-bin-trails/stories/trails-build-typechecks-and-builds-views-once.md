---
title: "trails build builds views once, writes autoload manifests and type-checks; --watch re-runs"
status: in-progress
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: one-cli
packages: [trailties, activerecord-cli]
deps: [activerecord-cli-drops-trails-tsc-runtime-dep]
deps-rfc: []
est-loc: 320
priority: null
pr: trails#10976
claim: "2026-12-01T18:26:41Z"
assignee: "record-constructor-typed-as-own-class"
blocked-by: null
---

## Context

`trailties/lib/commands/build.ts` (`BuildCommand#perform`) only calls
`buildAutoload({ views: true })`. Type checking is a separate bin
(`trails-tsc`), and `trails-tsc` rebuilds the views itself through
`buildConfiguredViews` (`activerecord-cli/lib/tsc-wrapper/cli.ts`). On
`examples/electron-writebook`:

- views build: 27.3 s
- `trails-tsc`: 36 s, including a second views build
- TS7 check alone: 8 s

RFC § Design, "CLI".

## Acceptance criteria

- [ ] activerecord-cli exports `typecheck({ configPath, schema, noEmit })`
      from `./tsc`, returning remapped diagnostics and an exit status. The
      `trails-tsc` bin calls it.
- [ ] `trails build` calls `buildViews` exactly once, then `buildAutoload`
      (with views already built), then `typecheck`. A test asserts the call
      counts.
- [ ] The check runs by default. `trails build --no-check` skips it and
      still builds views and manifests; a test covers both arms.
- [ ] `trails build --watch` runs `watchViews` and re-checks on change.
- [ ] `buildConfiguredViews` is deleted from activerecord-cli's
      `tsc-wrapper/cli.ts`, so the `trails-tsc` bin no longer builds views.
      The examples that relied on it (electron-writebook's `typecheck`)
      move to `trails build` in the same PR.
- [ ] trailties lists activerecord-cli under `dependencies`. trailties is
      the only package depending on both sides.
- [ ] The PR body records electron-writebook timings: the types step drops
      from about 63 s to 40 s or less.

## Definition of done

A `trails build` that shells out to the `trails-tsc` or `trails-tsc-views`
bins does not close this story.
