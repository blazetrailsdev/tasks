---
title: "ruby-compat-tarball-and-base-bundle-over-budget-on-main"
status: in-progress
updated: 2027-01-01
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12162
claim: "2027-01-01T14:09:55Z"
assignee: "ruby-compat-tarball-and-base-bundle-over-budget-on-main"
blocked-by: null
closed-reason: null
---

## Context

`scripts/package-size/measure.ts` fails when a metric is above its row in `scripts/package-size/baseline.json` plus `TOLERANCE` (1%). Main at f079be8d20 is over on two rows, so `Build & Type Check` is red for every PR that runs it:

| Row                    | Measured at f079be8d20 | Limit     | Baseline  |
| ---------------------- | ---------------------- | --------- | --------- |
| `ruby-compat` tarball  | 1,286,909              | 1,286,530 | 1,273,792 |
| `bundle:Base` minified | 2,965,340              | 2,964,624 | 2,935,272 |

Measured locally with `packages/ruby-compat/lib` and `packages/oauth2/lib` taken from main and the rest from the branch of trails#12162. The CI run of that PR's merge commit reports the same bundle figure (run 53146355984). trails#12162 itself adds 257 and 274 bytes.

`package-size-rows-sit-at-their-limits` (trails#12044) fixed the same state for four other rows.

## Acceptance criteria

- Measure on a fresh `pnpm build` of current main, and find which commits added to each row since its value was set.
- Growth that should not ship is removed. Growth that is real raises that one row with a one-line `reason`, as `docs/parity-gates.md` § "Package size and boot graph" prescribes.
- `TOLERANCE` is unchanged, and no row is reseeded in bulk.
- `pnpm tsx scripts/package-size/measure.ts` passes.
