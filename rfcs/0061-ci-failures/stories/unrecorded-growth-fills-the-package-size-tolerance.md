---
title: "Unrecorded package growth uses up the size tolerance, so merges that each pass red main together"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`scripts/package-size/measure.ts` fails when a metric is above `ceil(value * (1 + TOLERANCE))` of its row in `scripts/package-size/baseline.json` (`compare()`, `measure.ts:136`, `TOLERANCE` 1%). A PR that grows a package but stays under the limit passes without touching the row, and nothing reports the growth. Later PRs raise the row only by their own bytes and leave "drift already on main" out of the value, so the 1% fills up and stays full. Then merges that each passed alone red `main` together and pause the spawn loop.

This has happened at least four times: trails#12015, trails#12018, trails#12146 and trails#12218. Each fix raised rows by hand. In the last one, trails#12200 left `ruby-compat` unpacked 35 bytes under its limit, and trails#12202 (+255) and trails#12210 (+157) passed it with no row change.

The `ruby-compat` rows are at their limits again, measured on a full build of da23165461 (same numbers as CI job 165080313403):

| Row                    | Measured  | Limit                      | Left      |
| ---------------------- | --------- | -------------------------- | --------- |
| `ruby-compat` unpacked | 6,383,809 | 6,383,848 (6,320,641 + 1%) | 39 bytes  |
| `ruby-compat` tarball  | 1,294,793 | 1,294,927 (1,282,105 + 1%) | 134 bytes |
| `ruby-compat` entries  | 714       | 715 (707 + 1%)             | 1         |

`base-bundle-gzip-row-sits-at-its-limit` covers the two `bundle:Base` rows. This is a CI budget, not a Rails deviation: there is no Rails counterpart.

## Acceptance criteria

- [ ] Two PRs that each pass the size check cannot red `main` together by small growth neither of them recorded. The PR states the rule chosen and shows it on the trails#12202 and trails#12210 case.
- [ ] A PR that grows a row is told by how much, even when it is under the limit.
- [ ] `TOLERANCE` is not raised.
- [ ] The commits behind the drift left out of the three `ruby-compat` rows are named. Growth that should not ship is removed; growth that is real is recorded in its row with a one-line `reason`.
- [ ] `docs/parity-gates.md` § "Package size and boot graph" describes the rule, and `scripts/package-size/measure.test.ts` covers it.

## Ruling (operator, 2027-01-02)

Asked "Do you want me to apply both patches to #12204, so package size stops failing CI and only gives a warning at release?", the operator answered: "yes, apply both patches and push once". From trails#12204, `scripts/package-size/measure.ts` checks in CI only that no database driver loads with `Base`. The release workflow runs it with `--sizes`, which warns above 25% of a row (`TOLERANCE` 0.25) and never fails. Once trails#12204 merges, size growth cannot red `main`, and this ruling supersedes the acceptance criteria above, including "`TOLERANCE` is not raised" and the per-PR growth report. Do not work this story against them.
