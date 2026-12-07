---
title: "tzinfo-timezone-lookup-periods-offsets-up-to"
status: draft
updated: 2026-12-07
rfc: "0231-tzinfo-to-parity"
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

Split from `tzinfo-timezone-members-over-ruby-data-source` (its PR ported `all_data_zones`, `all_data_zone_identifiers`, `all_linked_zones`, `all_linked_zone_identifiers`, `all_country_zones`, `all_country_zone_identifiers`, `data_source`, `<=>` (`compareTo`), `hash`, and Comparable `==`, with the `tc_timezone.rb` tests `all data zones` through `to s` (`:338-439`), `compare` through `hash` (`:1679-1704`) and `inspect` (`:1864`)). The tests run over `test/tzinfo-data2` set as the RubyDataSource in `packages/tzinfo/test/timezone.test.ts`'s `beforeEach`.

Still missing from `tc_timezone.rb` (vendor/tzinfo/v2.0.6/test/tc*timezone.rb), none of which touch `to_local` / `utc_to_local` / `local**`/`now`/`strftime`/`*WithOffset` / zoneinfo:

- `get …` / `get proxy …` encoded-identifier variants, `get nil`, `get tainted*` (`:188-295`). Taint tests are `PERMANENT-SKIP: upstream` (`skip_if_taint_is_undefined_or_no_op`, `test/test_utils.rb:532-534`).
- `all`, `all identifiers` (`:328-337`): `Timezone.all_identifiers` is `data_source.timezone_identifiers` (`lib/tzinfo/timezone.rb:157-159`); trails still answers the Intl list (`lib/timezone.ts` `allIdentifiers`), which `Timezone.get` and et-orbi's `Timezone.all()` read.
- `period for local*` except `period for local nil`, and `period for utc*` (`:448-722`).
- `offsets up to*` (`:1457-1614`), `offsets_up_to` at `lib/tzinfo/timezone.rb:947-985`.
- `marshal data` (`:1716`), `_dump` / `_load` (`lib/tzinfo/timezone.rb:1137-1150`).
- `… missing data source` (`:1801-1855`).
- `abbreviation`, `abbr`, `dst?`, `base utc offset` (`:1869-1909`): `abbreviation` / `base_utc_offset` at `lib/tzinfo/timezone.rb:1048-1083`.
- `tc_timezone_proxy.rb`'s `valid with … encoded identifier` (`:44-79`) and `canonical linked` (`:82-106`), still `BLOCKED` skips.

## Acceptance criteria

- [ ] The `timezone.rb` members those tests reach are ported at their Ruby names (`offsets_up_to`, `abbreviation`, `base_utc_offset`, `_dump` / `_load`, `all_identifiers` over `data_source`).
- [ ] The tests above are ported by name in `packages/tzinfo/test/timezone.test.ts`; taint tests are `PERMANENT-SKIP: upstream`.
- [ ] `tc_timezone_proxy.rb`'s `valid with … encoded identifier`, `not exist with … encoded identifier` (parked: its 20 assertions reach `current_period_and_time`, `current_time_and_period`, `now`, `offsets_up_to`, `strftime`, `to_local`, `tc_timezone_proxy.rb:15-41`) and `canonical linked` pass.
