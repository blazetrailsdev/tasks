---
title: "The bundle:Base gzip row sits at its limit again"
status: draft
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The `bundle:Base` gzip row of `scripts/package-size/baseline.json` sits at its limit, so `Build & Type Check` can red on a PR that adds a few bytes. At 281c2600f5 `main` measured 827,641 bytes against a limit of 827,650 (819,456 + 1%): 9 bytes left. trails#12203 added 31 bytes and went red (CI run 53255674561), then found 64 bytes in `packages/activemodel/lib/validations/numericality.ts` and landed at 827,608.

trails#12200 then raised the row by its own 1,453 bytes, to 820,909. Each raise leaves "drift already on main" out of the value (826,526 at 24012d8159), so the older growth still uses up the 1% tolerance. The size after both merges has not been measured.

`package-size-rows-sit-at-their-limits` (trails#12044) and `ruby-compat-tarball-and-base-bundle-over-budget-on-main` (trails#12146) fixed the same state before. This is a CI budget, not a Rails deviation: there is no Rails counterpart.

## Acceptance criteria

- [ ] Measure on a fresh `pnpm build` of current main, and name the commits behind the drift the row's reason leaves out.
- [ ] Growth that should not load with `Base` is removed or moved behind an on-demand `import()`. Growth that is real raises the row with a one-line `reason`, as `docs/parity-gates.md` § "Package size and boot graph" prescribes.
- [ ] The `minified` row is checked the same way.
- [ ] `TOLERANCE` is unchanged, and no row is reseeded in bulk.
- [ ] `pnpm tsx scripts/package-size/measure.ts` passes with at least 1,000 bytes left on the gzip row.

## Ruling (operator, 2027-01-02)

Asked "Do you want me to apply both patches to #12204, so package size stops failing CI and only gives a warning at release?", the operator answered: "yes, apply both patches and push once". From trails#12204, `scripts/package-size/measure.ts` checks in CI only that no database driver loads with `Base`. The release workflow runs it with `--sizes`, which warns above 25% of a row (`TOLERANCE` 0.25) and never fails. Once trails#12204 merges, a `bundle:Base` row at its limit cannot red a PR, and this ruling supersedes the acceptance criteria above, including "`TOLERANCE` is unchanged". Do not work this story against them.
