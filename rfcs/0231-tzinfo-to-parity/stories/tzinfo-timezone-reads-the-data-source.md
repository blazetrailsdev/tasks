---
title: "Timezone's local-time and current-time members"
status: in-progress
updated: 2026-12-22
rfc: "0231-tzinfo-to-parity"
cluster: null
packages:
  - "tzinfo"
deps:
  [
    "tzinfo-timezone-subclasses",
    "tzinfo-data-definitions-generated",
    "tzinfo-timezone-lookup-periods-offsets-up-to",
    "tzinfo-timezone-get-over-data-source",
  ]
deps-rfc: []
est-loc: 450
priority: 10
pr: trails#11717
claim: "2026-12-22T17:44:37Z"
assignee: "tzinfo-timezone-reads-the-data-source"
blocked-by: null
closed-reason: null
---

## Context

`tzinfo-timezone-get-over-data-source` (trails#11704) made `Timezone.get` and
`all_identifiers` read `DataSource.get`, deleted the Intl stand-in in
`packages/tzinfo/lib/timezone.ts`, and ported `to_local` and `utc_to_local`
with their tests, the linked `get` tests and `marshal linked`. Earlier stories
ported the zone lists, `period_for_*`, `offsets_up_to`, `_dump` / `_load`,
`abbreviation` and `base_utc_offset`.

What remains here (`vendor/tzinfo/v2.0.6/lib/tzinfo/timezone.rb`):
`local_time` / `local_datetime` / `local_timestamp` (`:743-946`), `now`
(`:992`), `current_time_and_period` and `current_period_and_time` (`:1008`),
`strftime` (`:1039`), `utc_offset` and `observed_utc_offset`.

Tests: `tc_timezone.rb` (`period for local nil`, `new no args`, every
`local_*` / `now` / `current_*` / `strftime` / `utc_offset` /
`observed_utc_offset` test), `tc_timezone_utc.rb`, and `tc_timezone_proxy.rb`'s
`not exist with … encoded identifier` (`:15-41`) and
`valid with … encoded identifier` (`:44-79`), parked in
`packages/tzinfo/test/timezone-proxy.test.ts` because they call `now` and
`strftime`.
`tzinfo-timezone-get-is-case-sensitive` (0158) and
`time-zone-utc-offset-reads-current-period-base-offset` (0101) are neighbours
this story may close as a side effect; it does not re-file them.

## Acceptance criteria

- [ ] The members above are ported.
- [ ] `create_default_data_source`'s selection test and the `tc_data_source.rb`
      examples deferred from `tzinfo-data-source-base` are ported here.
- [ ] The tests above are ported by name, the two `tc_timezone_proxy.rb`
      encoded-identifier groups unparked, and activesupport's TimeZone tests
      stay green.
