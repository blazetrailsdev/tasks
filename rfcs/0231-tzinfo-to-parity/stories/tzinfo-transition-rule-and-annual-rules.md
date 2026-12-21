---
title: "Port TransitionRule's hierarchy and AnnualRules"
status: closed
updated: 2026-12-21
rfc: "0231-tzinfo-to-parity"
cluster: null
packages:
  - "tzinfo"
deps:
  - tzinfo-offset-transition-and-periods
  - tzinfo-timestamp-create-and-for
  - tzinfo-with-offset-classes
deps-rfc: []
est-loc: 500
priority: 4
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "operator 2026-12-21: trails ships its own tzinfo-data, so the host zoneinfo path is permanently unported; recorded by tzinfo-zoneinfo-files-are-permanently-unported"
---

## Context

`vendor/tzinfo/v2.0.6/lib/tzinfo/transition_rule.rb` (13: `TransitionRule`,
`DayOfYearTransitionRule`, `AbsoluteDayOfYearTransitionRule`,
`JulianDayOfYearTransitionRule`, `DayOfWeekTransitionRule`,
`DayOfMonthTransitionRule`, `LastDayOfMonthTransitionRule`) and
`annual_rules.rb` (7) have no TS files. Tests: `tc_transition_rule.rb`,
`tc_annual_rules.rb`. These model the POSIX-TZ tail of a TZif file.

## Acceptance criteria

- [ ] Both files are ported with the full class hierarchy and every member.
- [ ] Both test files are ported by name.
