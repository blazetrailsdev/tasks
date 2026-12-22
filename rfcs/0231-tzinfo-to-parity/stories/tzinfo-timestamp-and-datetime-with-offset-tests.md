---
title: "tzinfo-timestamp-and-datetime-with-offset-tests"
status: in-progress
updated: 2026-12-21
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11690
claim: "2026-12-21T22:34:43Z"
assignee: "tzinfo-data-split-per-region"
blocked-by: null
closed-reason: null
---

## Context

trails#11676 ported `vendor/tzinfo/v2.0.6/lib/tzinfo/timestamp_with_offset.rb` and
`datetime_with_offset.rb` (`packages/tzinfo/lib/timestamp-with-offset.ts`,
`packages/tzinfo/lib/datetime-with-offset.ts`) with their sibling `TimeWithOffset`
and `WithOffset`, but shipped only `tc_with_offset.rb` and `tc_time_with_offset.rb`
to stay under the LOC ceiling. `vendor/tzinfo/v2.0.6/test/tc_timestamp_with_offset.rb`
(21 tests) and `tc_datetime_with_offset.rb` (43 tests) are still unported. A
passing port of both was written on the PR branch, commit `1ffdb06c37`
(`packages/tzinfo/test/timestamp-with-offset.test.ts`,
`packages/tzinfo/test/datetime-with-offset.test.ts`); `git show 1ffdb06c37:<path>`
restores it, checked against `pnpm parity:test --package tzinfo`.

`tc_datetime_with_offset.rb` did not fit under the LOC ceiling of trails#11690 and is
out of this story's scope: `tzinfo-datetime-with-offset-tests` owns it.

## Acceptance criteria

- [ ] `packages/tzinfo/test/timestamp-with-offset.test.ts` ports `tc_timestamp_with_offset.rb` by name, 21 OK.
