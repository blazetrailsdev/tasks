---
title: "Vitest: the other project skips the precompiled view fixtures when they are unchanged"
status: in-progress
updated: 2026-12-23
rfc: "0403-agent-dev-loop-round-2"
cluster: test-startup
packages: [actionview, scripts]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11753
claim: "2026-12-23T12:04:33Z"
assignee: "legacy-names-gate-tolerates-files-deleted-mid-scan"
blocked-by: null
---

## Context

The `other` project's globalSetup, `packages/actionview/test/support/build-precompiled-fixtures.ts` (`vitest.config.ts:1115`), calls `buildViews` on `packages/actionview/test-fixtures/precompiled` and `packages/actionpack/test/fixtures/precompiled` on every run. The two trees hold five templates. In a CPU profile of `pnpm vitest run --project other packages/chunky-png/test/color.test.ts`, `compileViews` took 11.2s, and loading `trails-tsc` came before it.

Skipping the setup took the run from 24.0s and 25.4s to 15.7s and 16.4s (alternating pairs), CPU from about 28.6s to 16.2s, and peak memory from about 1 GB to 0.5 GB. trails#11509 made the setup files lean but did not look at this globalSetup.

## Acceptance criteria

- [ ] The setup is skipped when a content hash of its inputs matches the last successful run and the outputs exist. The inputs are both fixture trees, the compiler (`trails-tsc`, `tsc-core`, `tse-compiler`), the `actionview` sources and declarations the views are checked against, the TypeScript version, and the setup file itself.
- [ ] A skipped setup does not import `@blazetrails/trails-tsc`.
- [ ] A test shows that changing an input rebuilds, and that a failed build leaves no stamp.
- [ ] Two vitest runs started together on a cold tree both pass.
- [ ] The PR body has the before and after Duration of a one-file chunky-png run.

## Definition of done

A cache keyed on mtimes alone does not close this story.
