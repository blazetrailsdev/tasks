---
title: "tzinfo-timezone-get-over-data-source"
status: draft
updated: 2026-12-08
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

Split from `tzinfo-timezone-lookup-periods-offsets-up-to`. That PR ported `offsets_up_to`, `abbreviation`/`abbr`, `base_utc_offset` and `_dump`/`_load` (`vendor/tzinfo/v2.0.6/lib/tzinfo/timezone.rb:947-985, 1048-1083, 1137-1150`), plus the `tc_timezone.rb` tests `period for local*` / `period for utc*` (`:448-715`), `offsets up to*` (`:1457-1609`), `marshal data` (`:1722`), `abbreviation`, `abbr`, `dst?` and `base utc offset` (`:1869-1923`).

What is left depends on `Timezone.get` being `data_source.get_timezone_info(identifier).create_timezone` (`timezone.rb:127-129`) and `all_identifiers` being `data_source.timezone_identifiers` (`:157-159`). `packages/tzinfo/lib/timezone.ts` still answers both from Intl (`get`, `allIdentifiers`, `TZDB_NAMES`):

- `get …` / `get proxy …` encoded-identifier variants, `get nil` (`tc_timezone.rb:188-295`); taint variants are `PERMANENT-SKIP: upstream`.
- `all`, `all identifiers` (`:328-337`).
- `… missing data source` (`:1801-1862`).
- `tc_timezone_proxy.rb` `canonical linked` (`:82-106`): it needs `Timezone.get("UTC")` to answer a `LinkedTimezone` under RubyDataSource. It is still `it.skip` under `BLOCKED: tzinfo-timezone-reads-the-data-source`.
- The `*_time_with_unspecified_offset` / `*_nil_time` variants for `abbreviation`, `abbr`, `dst?` and `base_utc_offset` (`:14-31`, `:1883-1924`), and `period for local unsupported` / `period for utc unsupported` / `offsets up to unsupported *`.

## Acceptance criteria

- [ ] `Timezone.get` and `Timezone.allIdentifiers` read `DataSource.get()` as Ruby does, without breaking activesupport's `TimeZone`.
- [ ] The tests listed above are ported by name in `packages/tzinfo/test/timezone.test.ts` / `timezone-proxy.test.ts`, and `canonical linked` passes.
