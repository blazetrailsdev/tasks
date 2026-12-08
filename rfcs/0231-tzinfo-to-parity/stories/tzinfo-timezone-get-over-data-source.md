---
title: "Timezone.get and all_identifiers read the DataSource"
status: blocked
updated: 2026-12-08
rfc: "0231-tzinfo-to-parity"
cluster: null
packages:
  - "tzinfo"
deps:
  - tzinfo-data-source-loaded-at-boot
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11270
claim: "2026-12-08T17:25:01Z"
assignee: "tzinfo-timezone-get-over-data-source"
blocked-by: "parked on operator design decision: how tzinfo data reaches synchronous Timezone.get callers (awaited boot load broke non-booted consumers, CLI/generated apps and CI jobs without build:data; static import is the alternative) — see trails#11270"
closed-reason: null
---

## Context

Split from `tzinfo-timezone-lookup-periods-offsets-up-to`. That PR ported `offsets_up_to`, `abbreviation`/`abbr`, `base_utc_offset` and `_dump`/`_load` (`vendor/tzinfo/v2.0.6/lib/tzinfo/timezone.rb:947-985, 1048-1083, 1137-1150`), plus the `tc_timezone.rb` tests `period for local*` / `period for utc*` (`:448-715`), `offsets up to*` (`:1457-1609`), `marshal data` (`:1722`), `abbreviation`, `abbr`, `dst?` and `base utc offset` (`:1869-1923`).

What is left depends on `Timezone.get` being `data_source.get_timezone_info(identifier).create_timezone` (`timezone.rb:127-129`) and `all_identifiers` being `data_source.timezone_identifiers` (`:157-159`). `packages/tzinfo/lib/timezone.ts` still answers both from Intl (`get`, `allIdentifiers`, `TZDB_NAMES`):

- `get …` / `get proxy …` encoded-identifier variants, `get nil` (`tc_timezone.rb:188-295`); taint variants are `PERMANENT-SKIP: upstream`.
- `all`, `all identifiers` (`:328-337`).
- `… missing data source` (`:1801-1862`).
- `tc_timezone_proxy.rb` `canonical linked` (`:82-106`): it needs `Timezone.get("UTC")` to answer a `LinkedTimezone` under RubyDataSource. It is `it.skip` under `BLOCKED: tzinfo-timezone-get-over-data-source`.
- `offsets_up_to` on a real zone: `Timezone.get("Europe/London").offsetsUpTo(...)` raises `NotImplementedError: Subclasses must override transitions_up_to`. `_IntlDataTimezoneInfo` (`lib/timezone.ts`) overrides only `periodFor` / `periodsForLocal`. Ruby's `get` result answers `transitions_up_to` through its `DataTimezoneInfo` (`lib/tzinfo/data_sources/transitions_data_timezone_info.rb`).

## Acceptance criteria

- [ ] `Timezone.get` and `Timezone.allIdentifiers` read `DataSource.get()` as Ruby does, without breaking activesupport's `TimeZone`.
- [ ] `Timezone.get("Europe/London").offsetsUpTo(Time.utc(2020, 1, 1))` answers offsets instead of raising.
- [ ] The tests listed above are ported by name in `packages/tzinfo/test/timezone.test.ts` / `timezone-proxy.test.ts`, and `canonical linked` passes.
