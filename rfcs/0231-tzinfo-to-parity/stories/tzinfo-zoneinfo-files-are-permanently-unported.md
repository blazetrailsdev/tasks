---
title: "tzinfo: record the zoneinfo reader files as permanently unported"
status: in-progress
updated: 2026-12-21
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11690
claim: "2026-12-21T22:34:43Z"
assignee: "tzinfo-data-split-per-region"
blocked-by: null
closed-reason: null
---

## Context

Operator decision (2026-12-21): trails does not port tzinfo's reader for the operating system's zone files. trails ships the generated tzinfo-data, so `DataSource.createDefaultDataSource` always answers a `RubyDataSource`, and `ZoneinfoDataSource` would run only if an app asked for it.

Five files under `vendor/tzinfo/v2.0.6/lib/tzinfo/` exist only for that path. `transition_rule.rb` and `annual_rules.rb` model the POSIX-TZ tail of a TZif file, and only the reader and its parser use them:

- `data_sources/zoneinfo_data_source.rb`
- `data_sources/zoneinfo_reader.rb`
- `data_sources/posix_time_zone_parser.rb`
- `transition_rule.rb`
- `annual_rules.rb`

Their tests are `data_sources/tc_zoneinfo_data_source.rb`, `data_sources/tc_zoneinfo_reader.rb`, `data_sources/tc_posix_time_zone_parser.rb`, `tc_transition_rule.rb` and `tc_annual_rules.rb`.

`packages/tzinfo/lib/data-source.ts` still names `ZoneinfoDataSource` in `set("zoneinfo")` and in the fallback of `createDefaultDataSource`, so either one raises a `TypeError` today.

## Acceptance criteria

- [ ] `unportedFiles` in `packages/tzinfo/parity.config.ts` lists the five files and their five test files, with the reason above. A section in `docs/porting/out-of-scope.md` records the decision.
- [ ] `createDefaultDataSource` raises `DataSourceNotFound` with the gem's message when tzinfo-data is absent, instead of a `TypeError`.
- [ ] `DataSource.set("zoneinfo")` raises an error that says the source is not supported in trails.
- [ ] The `tc_data_source.rb` tests that need a `ZoneinfoDataSource` are `PERMANENT-SKIP`, citing the out-of-scope section.
- [ ] `pnpm parity:api --package tzinfo --missing` and `pnpm parity:test --package tzinfo --missing` no longer list these files.
