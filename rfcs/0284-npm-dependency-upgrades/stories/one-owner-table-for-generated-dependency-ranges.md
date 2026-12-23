---
title: "One owner table for the dependency ranges the generators write"
status: in-progress
updated: 2026-12-23
rfc: "0284-npm-dependency-upgrades"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11775
claim: "2026-12-23T22:14:33Z"
assignee: "one-owner-table-for-generated-dependency-ranges"
blocked-by: null
closed-reason: null
---

## Context

Which manifest owns a dependency range that the generators write is stated three times, found in review of
trails#11719:

- `scripts/deps/finish.ts:5-17` (`TRAILTIES`, `ACTIVERECORD_CLI`, `GENERATORS`, `ALIASES`), which moves the ranges
- `packages/trailties/test/support/workspace-ranges.ts:8-14` (`OWNERS`, `ALIASES`), which checks trailties' output
- `packages/activerecord-cli/test/init.test.ts:92` (`owners`), which checks `ar init`'s output

They agree today because trails#11719 copied the tests' owners. Nothing holds them together: an owner changed
in one place makes `pnpm deps:finish` write a range that a generator test then refuses.

## Acceptance criteria

- [ ] The owners and the `typescript` alias are stated once, and `finish.ts` and both generator tests read them
- [ ] Changing an owner in that one place changes what `deps:finish` writes and what both tests expect
- [ ] No package's published files import from `scripts/`
- [ ] `pnpm deps:finish` changes nothing on a clean tree, and the app, plugin and `ar init` range tests pass
