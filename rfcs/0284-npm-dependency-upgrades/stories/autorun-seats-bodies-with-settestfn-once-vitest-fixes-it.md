---
title: "autorun-seats-bodies-with-settestfn-once-vitest-fixes-it"
status: draft
updated: 2026-12-23
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/activesupport/lib/testing/autorun.ts:158-162` keeps a `testFns` WeakMap and
assigns `TestRunner.prototype.runTask`, so that a wrapped test body (isolation, exception
capture) runs in place of the original. Before vitest 5 the wrapped body was seated with
`setFn` from `vitest/suite`, which vitest 5 removed.

Its replacement, `TestRunner.setTestFn`, does not work: vitest assigns it `getFn`
(vitest-dev/vitest#11639, open, still broken in 5.2.0-beta.3). `runTask` stands in for it.
`packages/trailties/test/support/isolation/child/runner.mjs` carries the matching
`runTask` call.

Wait for a vitest release that fixes the issue, then block or pick this up accordingly.

## Acceptance criteria

- The workspace's vitest is a release that fixes vitest-dev/vitest#11639.
- `autorun.ts` seats a wrapped body with `TestRunner.setTestFn` and reads it with
  `TestRunner.getTestFn`; the `testFns` map and the `runTask` assignment are gone.
- The isolation child runner no longer needs its `runTask` hook.
- `packages/activesupport/test/testing` and the trailties isolation tests pass.
