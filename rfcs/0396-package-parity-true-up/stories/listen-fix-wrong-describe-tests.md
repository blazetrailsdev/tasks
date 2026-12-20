---
title: "listen: move 1 tests into the describe block Ruby uses"
status: in-progress
updated: 2026-12-20
rfc: "0396-package-parity-true-up"
cluster: listen-tests
packages:
  - "listen"
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11624
claim: "2026-12-20T14:31:46Z"
assignee: "connection-pool-fork-tracker-defined-under-guard"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package listen --missing --cached` on `3d2c9df2a7` counts these tests as present but under a describe path that does not match the Ruby class/context, so they do not score.

- `lib/listen/thread_spec.rb → listen/thread.test.ts`
  - 1 test(s) under the wrong describe

## Acceptance criteria

- [ ] Run `pnpm parity:test --package listen --missing` to see each test's expected describe path, and move or rename the describe to match.
- [ ] The Desc column is 0 for these files.
