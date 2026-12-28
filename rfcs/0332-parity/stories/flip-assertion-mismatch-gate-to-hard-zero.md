---
title: "Flip the assertion-mismatch gate from ratchet to hard zero"
status: draft
updated: 2026-12-28
rfc: "0332-parity"
cluster: enforcement
packages:
  - "parity"
  - "activerecord"
  - "activesupport"
deps:
  - "widen-assertion-report-packages-and-seed-mark"
  - "size-and-file-assertion-work-for-widened-packages"
  - "assertions-associations-and-eager"
  - "assertions-attribute-methods-test"
  - "assertions-autosave-association"
  - "assertions-base-test"
  - "assertions-belongs-to-has-one-inverse"
  - "assertions-calculations-test"
  - "assertions-database-tasks-and-schema-dumper"
  - "assertions-enum-dirty-strict-loading"
  - "assertions-finder-test"
  - "assertions-habtm-and-nested-through"
  - "assertions-has-many-associations"
  - "assertions-has-many-through-cluster"
  - "assertions-migration-cluster"
  - "assertions-persistence-and-nested-attributes"
  - "assertions-postgresql-geometric-array-and-adapter"
  - "assertions-postgresql-range-and-schema"
  - "assertions-reflection-primary-keys-multiparameter"
  - "assertions-relations-test"
  - "assertions-scoping-relation-batches-insert-all"
  - "assertions-sqlite3-adapter"
  - "assertions-tail-adapters-1"
  - "assertions-tail-adapters-2"
  - "assertions-tail-adapters-3a"
  - "assertions-tail-adapters-3b"
  - "assertions-tail-adapters-3c"
  - "assertions-tail-associations-1"
  - "assertions-tail-root-1"
  - "assertions-tail-root-2"
  - "assertions-tail-root-3"
  - "assertions-tail-root-4"
  - "assertions-tail-root-5a"
  - "assertions-tail-root-5b"
  - "assertions-tail-root-5c"
  - "assertions-tail-root-6a"
  - "assertions-tail-root-6b"
  - "assertions-transactions-locking-and-pool"
  - "assertions-validations-and-encryption"
  - "assertions-activesupport-date-time-ext"
  - "assertions-activesupport-duration-remainder"
  - "assertions-activesupport-hash-cluster-remainder"
  - "assertions-activesupport-logging-tail"
  - "assertions-activesupport-module-class-remainder"
  - "assertions-activesupport-string-ext-multibyte-safe-buffer"
  - "assertions-activesupport-time-ext"
  - "assertions-activesupport-time-with-zone-test"
  - "assertions-activesupport-time-zone-test"
  - "assertions-associations-test"
  - "assertions-date-parse-unported-parsers"
  - "assertions-globalid-locator"
  - "assertions-migration-constraint-files"
  - "assertions-migration-test-file"
  - "assertions-activesupport-time-with-zone-structural-remainder"
  - "assertions-activesupport-time-ext-source-remainder"
  - "assertions-activesupport-module-class-third-pass"
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Assertion mismatches only ratchet today: `packages/parity/lib/test-compare/assertion-ratchet.ts` fails a package whose count, kind or value mismatches grow past main's, so debt can come back as fast as it was burned and then sit there. Gate mismatches already went the rest of the way: `enforceGateZero` (`packages/parity/lib/test-compare/compare.ts:109`, over `GATE_ENFORCED_PACKAGES` at `:101`) exits non-zero with no baseline. This story does the same for the three assertion axes.

Read on 2026-12-14 from main's CI artifact for trails#11443 (`convention-comparison.json`): every compared package is at 0 count / 0 kind / 0 value except two, with one test each.

- `actiondispatch` 1 / 1 / 0: "logs exception causes" in `DebugExceptionsTest`, 13 assertions against Rails' 8.
- `rack` 1 / 1 / 0: "notice environment errors", 78 assertions against Rack's 88.

The value mismatches the old blocker note listed are gone. This story does the flip. `price-assertion-ratchet-hard-gate-promotion` (RFC 0127) only asks whether a flip is affordable, and the numbers above answer it.

## Acceptance criteria

- `pnpm parity:test --check` fails when an enforced package reports a non-zero assertion-count, assertion-kind or assertion-value mismatch, with no base artifact to absorb it.
- The enforced package set is explicit and named in code, as `GATE_ENFORCED_PACKAGES` is. It holds every compared package that reads 0/0/0 when the PR is written.
- A package left out of the set stays under the ratchet in `assertion-ratchet.ts`. `actiondispatch` and `rack` are left out only if their one test is still open, and each then has a story for it.
- A test shows a single new mismatch in an enforced package failing the check.
- CONTRIBUTING.md § "Assertion-mismatch ratchet" says which packages are at hard zero.

## Re-checked 2026-12-27

Against trails `dfe898c189`. Where this note and the text above disagree, this note is current.

Unblocked: the burndown it waited for is over. The comparison of main's CI at that commit gives the same numbers as 2026-12-14. Of 139 compared packages, only `actiondispatch` (1 count, 1 kind) and `rack` (1 count, 1 kind) are above zero. `GATE_ENFORCED_PACKAGES` is now at `packages/parity/lib/test-compare/compare.ts:114` and `enforceGateZero` at `:143`.
