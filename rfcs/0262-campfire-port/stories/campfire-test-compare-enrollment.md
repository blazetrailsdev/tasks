---
title: "Campfire: converge matched-test assertion debt to zero and enroll in parity:test"
status: claimed
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: "2026-12-13T02:30:06Z"
assignee: "campfire-mentionees-test-user-path-missing-from-render"
blocked-by: null
closed-reason: null
---

## Context

Enrolling Campfire's tests in `parity:test` (`vendor/sources.ts`'s `campfire` package, `compareTests`, and `testRoot` in `examples/campfire/parity.config.ts`) reds the assertion-mismatch ratchet (`scripts/ci/bg-gates.mjs` `assertions`): a package absent from `convention-comparison.json` at the base must enroll with zero matched-test assertion debt. As of trails#10888, Campfire measures 560/592 tests matched, with 31 assertion-count mismatches and 172 assertion-kind mismatches against `vendor/campfire/v1.5.13/test/`.

## Acceptance criteria

- Every matched Campfire test makes upstream's assertions with upstream's kinds (CONTRIBUTING.md, "Porting a Minitest assertion"), so both mismatch counts are 0.
- `compareTests` is enabled for `campfire`, `testRoot` is set, `campfire` is in `vendor/sources.test.ts`'s test-compared list, and the ratchet passes.
