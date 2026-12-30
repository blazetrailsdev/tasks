---
title: "ruby-compat's tarball budget has 22 bytes left, so the next PR that adds to it reds CI"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

`scripts/package-size/measure.ts` fails when a metric is above `ceil(value * 1.01)` of its row in `scripts/package-size/baseline.json` (`compare()`, `measure.ts:135`, `TOLERANCE`). trails#12018 raised `ruby-compat`'s `unpacked` row after 18 PRs together passed it. Two other `ruby-compat` rows still pass and were left alone, but sit at their limits. Measured on a full build at 238b840746, the same numbers CI printed:

| Row                   | Measured  | Limit                      | Left     |
| --------------------- | --------- | -------------------------- | -------- |
| `ruby-compat` tarball | 1,244,473 | 1,244,495 (1,232,173 + 1%) | 22 bytes |
| `ruby-compat` entries | 705       | 706 (699 + 1%)             | 1        |

Almost any PR that adds to `ruby-compat` crosses the tarball limit and reds `Build & Type Check`. If two PRs cross it only together, main goes red and the spawn loop pauses.

The tarball measured 1,232,270 at 94379a1edd (trails#11938, which set the row). The largest additions since: trails#11973 +3,268, trails#11964 +3,195, trails#11969 +1,195, trails#12004 +1,077, trails#12001 +953, trails#11999 +942. Every export added in that range is in use.

`package-size-rows-sit-at-their-limits` covers four other rows (`activerecord`, `activemodel`, `bundle:Base`) and not these. One PR can close both.

This is a CI budget, not a Rails deviation: there is no Rails counterpart.

## Acceptance criteria

- Measure on a fresh `pnpm build` of current main.
- Growth that is dead or should not ship is removed from the package. Growth that is real raises the tarball row, and the entries row if it needs it, to the measured size with a one-line `reason`, as `docs/parity-gates.md` § "Package size and boot graph" prescribes.
- `TOLERANCE` is unchanged, and no row is reseeded in bulk.
- `pnpm tsx scripts/package-size/measure.ts` passes.
