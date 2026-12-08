---
title: "Port Timezone's period_for_*, offsets_up_to, abbreviation, base_utc_offset and marshal members"
status: done
updated: 2026-12-08
rfc: "0231-tzinfo-to-parity"
cluster: null
packages:
  - "tzinfo"
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11256
claim: "2026-12-08T11:48:58Z"
assignee: "tzinfo-skips-resolved-or-permanent"
blocked-by: null
closed-reason: null
---

## Context

Split from `tzinfo-timezone-members-over-ruby-data-source` (its PR ported `all_data_zones`, `all_data_zone_identifiers`, `all_linked_zones`, `all_linked_zone_identifiers`, `all_country_zones`, `all_country_zone_identifiers`, `data_source`, `<=>` (`compareTo`), `hash`, and Comparable `==`, with the `tc_timezone.rb` tests `all data zones` through `to s` (`:338-439`), `compare` through `hash` (`:1679-1704`) and `inspect` (`:1864`)). The tests run over `test/tzinfo-data2` set as the RubyDataSource in `packages/tzinfo/test/timezone.test.ts`'s `beforeEach`.

Still missing from `tc_timezone.rb` (`vendor/tzinfo/v2.0.6/test/tc_timezone.rb`), none of which need `Timezone.get` to read the DataSource:

- `period for local*` except `period for local nil`, and `period for utc*` (`:448-722`).
- `offsets up to*` (`:1457-1621`), `offsets_up_to` at `lib/tzinfo/timezone.rb:947-985`.
- `marshal data` (`:1722`), `_dump` / `_load` (`lib/tzinfo/timezone.rb:1137-1150`).
- `abbreviation`, `abbr`, `dst?`, `base utc offset` and their unspecified-offset / nil-time variants (`:14-31`, `:1869-1924`): `abbreviation` / `base_utc_offset` at `lib/tzinfo/timezone.rb:1048-1083`.

Everything that needs `get` / `all_identifiers` over the DataSource (`get …`, `all`, `all identifiers`, `… missing data source`, `tc_timezone_proxy.rb`'s `canonical linked`) moved to `tzinfo-timezone-get-over-data-source`.

## Acceptance criteria

- [ ] `offsets_up_to`, `abbreviation`, `base_utc_offset` and `_dump` / `_load` are ported at their Ruby names.
- [ ] The tests above are ported by name in `packages/tzinfo/test/timezone.test.ts`.
