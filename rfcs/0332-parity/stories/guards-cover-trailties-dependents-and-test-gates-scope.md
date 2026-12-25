---
title: "pnpm guards covers the trailties dependent list and the testGates scope check"
status: draft
updated: 2026-12-25
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm guards` (`packages/parity/lib/guards.json`) is the pre-PR step for a new
package. trails#11855 added `@blazetrails/flipper`, passed it, and then failed
Repo Checks on two tests that a new package can break and `guards.json` does not
name:

- `scripts/ci-suite-coverage.test.ts`, "selects unit packages by reverse closure
  and runs everything on infra": its hand-kept `trailties` string lists every
  package that depends on trailties, so a new dependent must be added.
- `packages/parity/test/api-compare/scope.test.ts`, "judge populations every
  scoped package is outside of": every package in `GATE_ENFORCED_PACKAGES` must
  be in the output of `scripts/ci/pr-scope.sh --print-comparison-full-packages`.
  It fails when a new package is enrolled in `testGates`.

`parity:changed --full` did not catch the second case either: its scoped
test comparison runs without `--check` (`packages/parity/lib/comparison.ts`, the
`SCOPED` `test-compare` gate), so `collapsedPackages`
(`packages/parity/lib/test-compare/compare.ts`) judged flipper only in CI.

## Acceptance criteria

- [ ] `pnpm guards` runs both tests, or the `trailties` list is read from the
      package manifests and needs no guard.
- [ ] Adding a package that depends on trailties, or enrolling one in `testGates`
      with under half its tests matched, fails a local pre-PR check.
- [ ] `docs/parity-gates.md`, "Hand-kept lists", still describes what runs.
