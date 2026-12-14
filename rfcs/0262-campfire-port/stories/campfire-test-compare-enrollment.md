---
title: "Campfire: converge matched-test assertion debt to zero and enroll in parity:test"
status: done
updated: 2026-12-14
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 1100
priority: null
pr: trails#11426
claim: "2026-12-14T10:26:06Z"
assignee: "campfire-test-compare-enrollment"
blocked-by: null
closed-reason: null
---

## Context

Enrolling Campfire's tests in `parity:test` (`vendor/sources.ts`'s `campfire` package, `compareTests`, and `testRoot` in `examples/campfire/parity.config.ts`) reds the assertion-mismatch ratchet (`scripts/ci/bg-gates.mjs` `assertions`): a package absent from `convention-comparison.json` at the base must enroll with zero matched-test assertion debt. As of trails#10888, Campfire measures 560/592 tests matched, with 31 assertion-count mismatches and 172 assertion-kind mismatches against `vendor/campfire/v1.5.13/test/`.

**Finished work exists, unmerged.** It was left out of trails#11390 for size. It is commit `b8b5efda08` on the
local branch `campfire-test-compare-enrollment` in the shared trails checkout (not pushed). Its parent is a
pre-merge commit of trails#11390, so cherry-pick that one commit onto `main` and do not rebase the branch. At that
commit `pnpm parity:test --package chat --assertions` reports 586/592 matched, 87/87 files and no assertion
mismatches. Not run there: the browser system tests, `vendor/sources.test.ts`, and `parity:test` for the other
packages after the `packages/parity/lib/test-compare` extractor changes. At about 1,100 lines it needs the
operator to waive the PR ceiling or a split.

## Acceptance criteria

- Every matched Campfire test makes upstream's assertions with upstream's kinds (CONTRIBUTING.md, "Porting a Minitest assertion"), so both mismatch counts are 0.
- `compareTests` is enabled for `campfire`, `testRoot` is set, `campfire` is in `vendor/sources.test.ts`'s test-compared list, and the ratchet passes.
