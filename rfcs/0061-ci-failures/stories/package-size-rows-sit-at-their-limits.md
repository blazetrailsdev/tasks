---
title: "Four package-size rows sit at their limits, so the next small PR reds main"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

`scripts/package-size/measure.ts` fails when a metric is above `ceil(value * 1.01)` of its row in `scripts/package-size/baseline.json` (`compare()`, `TOLERANCE`). Main went red at d2522f26fa because trails#11995 and trails#12000 each fitted `activesupport`'s tarball budget alone and passed it together (fixed in trails#12015). Other rows were as close at that commit (CI run 52510007981):

| Row                    | Measured | Limit                  | Left        |
| ---------------------- | -------- | ---------------------- | ----------- |
| `activerecord` entries | 1177     | 1177 (1165 + 1%)       | 0           |
| `activemodel` entries  | 237      | 237 (234 + 1%)         | 0           |
| `bundle:Base` gzip     | 810,944  | 811,950 (803,910 + 1%) | 1,006 bytes |
| `activerecord` tarball | 993,943  | 995,297 (985,442 + 1%) | 1,354 bytes |

The next PR that ships one more file in `activerecord` or `activemodel` reds `Build & Type Check`, and two small PRs that merge together can red main again.

This is a CI budget, not a Rails deviation: there is no Rails counterpart.

## Acceptance criteria

- Measure on a fresh `pnpm build` of current main, and find which commits added to each row above since its value was set.
- Growth that is dead or should not ship is removed from the package. Growth that is real raises that one row to the measured size with a one-line `reason`, as `docs/parity-gates.md` § "Package size and boot graph" prescribes.
- `TOLERANCE` is unchanged, and no row is reseeded in bulk.
- `pnpm tsx scripts/package-size/measure.ts` passes.
