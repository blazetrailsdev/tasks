---
title: "trailties: move 17 tests into the describe block Ruby uses"
status: ready
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: trailties-tests
packages:
  - "trailties"
deps: []
deps-rfc: []
est-loc: 85
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:test --package trailties --missing --cached` on `3d2c9df2a7` counts these tests as present but under a describe path that does not match the Ruby class/context, so they do not score.

- `engine/lazy_route_set_test.rb → engine/lazy-route-set.test.ts`
  - 17 test(s) under the wrong describe

## Acceptance criteria

- [ ] Run `pnpm parity:test --package trailties --missing` to see each test's expected describe path, and move or rename the describe to match.
- [ ] The Desc column is 0 for these files.
