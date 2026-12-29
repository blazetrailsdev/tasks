---
title: "time-zone-local-reads-its-seventh-argument-as-microseconds"
status: draft
updated: 2026-12-29
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails' `TimeZone#local(*args)` passes its arguments straight to `Time.utc`
(`activesupport/lib/active_support/values/time_zone.rb:370-373`), so the seventh is microseconds.
`packages/activesupport/lib/values/time-zone.ts:297-306` names it `millisecond` and multiplies it by 1000.

A seventh argument is therefore read 1000 times too large. Since trails#12014, `Time.utc` raises
`subsecx out of range` for a `usec` of 1,000,000 or more, as Ruby does, so a value of 1000 to 999,999, which is
valid in Rails, raises. Before that it rolled into the seconds. The review of trails#12014 found no caller in
`packages/*/lib` that passes a seventh argument.

The method also gives each argument a default and loops over `periodForLocal`, where Rails has two lines.

## Acceptance criteria

- [ ] `TimeZone#local` passes its seventh argument to `Time.utc` as microseconds.
- [ ] `local(2000, 1, 1, 0, 0, 0, 999999)` has a `usec` of 999999, as in Rails; a test covers it.
- [ ] Each remaining difference from `time_zone.rb:370-373` is converged, or carries a receipt.
