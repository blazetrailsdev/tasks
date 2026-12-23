---
title: "tzinfo-new-york-city-zone-test"
status: in-progress
updated: 2026-12-23
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 12
pr: trails#11748
claim: "2026-12-23T11:04:31Z"
assignee: "tzinfo-new-york-city-zone-test"
blocked-by: null
closed-reason: null
---

## Context

`tzinfo-small-files-and-city-zone-tests` covered eight test files. Its PR (trails#11731) left out
`vendor/tzinfo/v2.0.6/test/tc_timezone_new_york.rb` (3 tests) to stay under the LOC
ceiling. It exercises `Timezone` in `packages/tzinfo/lib/timezone.ts`, the port of
`vendor/tzinfo/v2.0.6/lib/tzinfo/timezone.rb`.

A passing port (173 lines) is on that PR's branch, commit `50e77a7fd30cb1a19893ed778cd93da3b94dccc6`. Fetch the PR head
(`git fetch origin pull/11731/head`) and then
`git show 50e77a7fd30cb1a19893ed778cd93da3b94dccc6:packages/tzinfo/test/timezone-new-york.test.ts` restores it.

## Acceptance criteria

- [ ] `packages/tzinfo/test/timezone-new-york.test.ts` ports `tc_timezone_new_york.rb` by name, 3 OK in `pnpm parity:test --package tzinfo`.
