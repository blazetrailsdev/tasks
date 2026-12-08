---
title: "Timezone's local-time and current-time members read the DataSource, retiring the Intl stand-in"
status: ready
updated: 2026-11-10
rfc: "0231-tzinfo-to-parity"
cluster: null
packages:
  - "tzinfo"
deps:
  - tzinfo-timezone-subclasses
  - tzinfo-zoneinfo-data-source
  - tzinfo-data-definitions-generated
  - tzinfo-timezone-lookup-periods-offsets-up-to
  - tzinfo-timezone-get-over-data-source
deps-rfc: []
est-loc: 450
priority: 10
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/tzinfo/lib/timezone.ts:1-8` is a "TZInfo 2 stand-in, backed by the
built-in Intl API and the tzdata that `@blazetrails/date` carries".

Narrowed by `tzinfo-timezone-members-over-ruby-data-source` (trails#11224),
which ported `all_data_zones`, `all_data_zone_identifiers`, `all_linked_zones`,
`all_linked_zone_identifiers`, `all_country_zones`,
`all_country_zone_identifiers`, `get_proxies`, `data_source`, `<=>`, `hash`
and `include Comparable`. `tzinfo-timezone-lookup-periods-offsets-up-to` ported
`period_for_*`, `offsets_up_to`, `_dump` / `_load`, `abbreviation` and
`base_utc_offset`; `tzinfo-timezone-get-over-data-source` owns `get`,
`all` / `all_identifiers` and the missing-data-source tests.

What remains here (`vendor/tzinfo/v2.0.6/lib/tzinfo/timezone.rb`): `to_local`
(`:548`), `utc_to_local` (`:572`), `local_time` / `local_datetime` /
`local_timestamp` (`:743-946`), `now` (`:992`), `current_time_and_period`
and `current_period_and_time` (`:1008`), `strftime` (`:1039`), `utc_offset`,
`observed_utc_offset` and the Intl retirement.

`Timezone.get` still validates against the Intl list, so `allDataZones()`
answers proxies that raise on use: with `test/tzinfo-data2`, `Factory` is in
`dataTimezoneIdentifiers()` but `Timezone.get("Factory")` throws
`InvalidTimezoneIdentifier`, where Ruby's `get` is
`data_source.get_timezone_info(identifier).create_timezone` (`:127-139`).

Tests: `tc_timezone.rb` (`period for local nil`, linked `get`,
`marshal linked`, `new no args`, every `to_local` / `utc_to_local` /
`local_*` / `now` / `current_*` / `strftime` / `utc_offset` /
`observed_utc_offset` test), `tc_timezone_utc.rb`, and
`tc_timezone_proxy.rb`'s `not exist with … encoded identifier` (`:15-41`)
and `valid with … encoded identifier` (`:44-79`), parked in
`packages/tzinfo/test/timezone-proxy.test.ts`.
`tzinfo-timezone-get-is-case-sensitive` (0158) and
`time-zone-utc-offset-reads-current-period-base-offset` (0101) are neighbours
this story may close as a side effect; it does not re-file them.

## Acceptance criteria

- [ ] The members above are ported, and periods come from `DataSource.get`,
      not from `Intl`.
- [ ] The `@boundary-file` Intl path is deleted, or each remaining use is a
      receipted boundary; `Timezone.get("Factory")` resolves over
      `tzinfo-data2`.
- [ ] `create_default_data_source`'s selection test and the `tc_data_source.rb`
      examples deferred from `tzinfo-data-source-base` are ported here.
- [ ] The tests above are ported by name, the two `tc_timezone_proxy.rb`
      encoded-identifier groups unparked, and activesupport's TimeZone tests
      stay green on the generated tzinfo-data, with no host `zoneinfo`
      required.
