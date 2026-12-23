---
title: "tzinfo-datetime-with-offset-tests"
status: in-progress
updated: 2026-12-23
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11731
claim: "2026-12-23T00:26:35Z"
assignee: "tzinfo-small-files-and-city-zone-tests"
blocked-by: null
closed-reason: null
---

## Context

`tzinfo-timestamp-and-datetime-with-offset-tests` covered two test files. Its PR
shipped `tc_timestamp_with_offset.rb` and left out
`vendor/tzinfo/v2.0.6/test/tc_datetime_with_offset.rb` (43 tests) to stay under
the LOC ceiling. The class under test is `packages/tzinfo/lib/datetime-with-offset.ts`,
the port of `vendor/tzinfo/v2.0.6/lib/tzinfo/datetime_with_offset.rb`.

A passing port (384 lines) is on trails#11676's branch, commit `1ffdb06c37`.
`git fetch origin pull/11676/head` and then
`git show 1ffdb06c37:packages/tzinfo/test/datetime-with-offset.test.ts` restore it.
It was run again on 2026-12-21 and passes unchanged.

## Acceptance criteria

- [ ] `packages/tzinfo/test/datetime-with-offset.test.ts` ports `tc_datetime_with_offset.rb` by name, 43 OK in `pnpm parity:test --package tzinfo`.
