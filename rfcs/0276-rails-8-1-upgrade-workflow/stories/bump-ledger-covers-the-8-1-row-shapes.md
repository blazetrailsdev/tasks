---
title: "Bump ledger and dry run cover the 8.1 row shapes: file seeds, param and block skips, test rows, an unfounded @inlinedFrom"
status: in-progress
updated: 2026-12-07
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: entry
packages: [parity]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11219
claim: "2026-12-07T01:24:22Z"
assignee: "call-args-naming-trailties-generators-commands"
blocked-by: null
closed-reason: null
---

## Context

RFC § 2 "Gates". The 2026-12-04 `v8.0.5.2` → `v8.1.4.1` dry run left gates red
with the seed ledgered that the ledger should scope:

- extra-surface: 122 of 127 new rows sit on a seeded file
  (attribution column "file seed") and are not skipped;
- parameter-name and block-parameter: "skipped 0 row(s) on a bump-ledgered
  pair" where 24 and 7 rows are on drift pairs;
- test comparison and assertion-mismatch: 1 mismatch skipped against 198 test
  rows;
- `compare.ts --calls` throws on an `@inlinedFrom` whose Rails body the
  candidate deleted (`ActiveModel::Type::SerializeCastValue#initialize`,
  `packages/activerecord/lib/normalization.ts`), so seven call-derived gates
  are unmeasured.

## Acceptance criteria

- [ ] Each of the four is traced to its cause in
      `packages/parity/lib/api-compare/bump-ledger.ts` or the lint it feeds,
      and fixed, with a unit test per shape.
- [ ] An unfounded `@inlinedFrom` is an inlined-from gate finding, not a
      throw, so `parity:api --calls` completes on the candidate; at
      `v8.0.5.2` the inlined-from gate stays green.
- [ ] Re-running the dry run leaves red, with the seed ledgered, only the
      off-ledger rows RFC § 2 assigns to the flip.
