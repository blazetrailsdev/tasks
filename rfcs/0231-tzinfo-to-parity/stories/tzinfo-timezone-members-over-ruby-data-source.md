---
title: "Port Timezone's lookup, enumeration, period and offsets_up_to members over the RubyDataSource"
status: in-progress
updated: 2026-12-07
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: ["tzinfo"]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11224
claim: "2026-12-07T13:24:21Z"
assignee: "tzinfo-offset-and-period-accessor-tests"
blocked-by: null
closed-reason: null
---

## Context

This story is split out of `tzinfo-timezone-reads-the-data-source`. That story ports 22 missing `timezone.rb` members, 111 missing `tc_timezone.rb` tests, the 13 deferred `tc_data_source.rb` examples and the Intl stand-in's retirement, all at an est-loc of 650. The whole story waits on the with-offset → transition-rule → zoneinfo chain.

Most of `Timezone` does not depend on that chain. `RubyDataSource` and the generated tzinfo-data are the default source (`tzinfo-data-definitions-generated`), and `DataTimezone` already reads periods from its info (`data-timezone-delegates-periods-to-info`). The 83 missing `tc_timezone.rb` tests (trails `da5898cad2`, 2026-12-05) that don't touch `to_local` / `utc_to_local` / `local_*` / `now` / `strftime` / `*WithOffset` / zoneinfo are:

- `get …` / `get proxy …` encoded-identifier variants, `get nil`, `get tainted*` (`tc_timezone.rb:188-295`)
- `all`, `all identifiers`, `all data zones`, `all data zone identifiers`, `all linked zones`, `all linked zone identifiers`, `all country zones`, `all country zone identifiers` (`:328-381`)
- `identifier`, `name`, `friendly identifier*`, `to s` (`:392-439`)
- `period for local*` except `period for local nil`, and `period for utc*` (`:448-722`)
- `offsets up to*` (`:1457-1614`)
- `compare`, `compare non comparable`, `equality`, `eql`, `hash`, `marshal data` (`:1679-1722`)
- `… missing data source` (`:1801-1855`), `inspect`, `abbreviation`, `abbr`, `dst?`, `base utc offset` (`:1864-1909`)

## Acceptance criteria

- [ ] The `timezone.rb` members those tests reach are ported at their Ruby names and read periods through `DataSource.get` (`offsets_up_to`, `all_*`, `get_proxies`, `canonical_zone`, `abbreviation`, `base_utc_offset`, `_dump` / `_load`, `data_source`, …).
- [ ] The 83 tests above are ported by name in `packages/tzinfo/test/timezone.test.ts`. Ruby-only taint tests are `PERMANENT-SKIP` with a reason.
- [ ] If the work passes the LOC ceiling, split it at a line range of `tc_timezone.rb` and file a follow-up story.
- [ ] `tzinfo-timezone-reads-the-data-source` is narrowed to the rest (`to_local`, `utc_to_local`, `local_*`, `now`, `current_*`, `strftime`, `utc_offset`, `observed_utc_offset`, `period for local nil`, linked `get`, `marshal linked`, `new no args`, `tc_timezone_utc.rb`, the `tc_data_source.rb` selection tests, Intl retirement).
