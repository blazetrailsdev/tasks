---
title: "tzinfo-data-source-loaded-at-boot"
status: blocked
updated: 2026-12-08
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11270
claim: "2026-12-08T18:32:00Z"
assignee: "tzinfo-timezone-get-over-data-source"
blocked-by: "parked on operator design decision: how tzinfo data reaches synchronous Timezone.get callers (awaited boot load broke non-booted consumers, CLI/generated apps and CI jobs without build:data; static import is the alternative) — see trails#11270"
closed-reason: null
---

## Context

`Timezone.get` is `data_source.get_timezone_info(identifier).create_timezone`
and `all_identifiers` is `data_source.timezone_identifiers`
(`vendor/tzinfo/v2.0.6/lib/tzinfo/timezone.rb:127-129, 157-159`).
`packages/tzinfo/lib/timezone.ts` still answers both from Intl because nothing
outside `packages/tzinfo/test` ever loads a data source:

- `DataSource.createDefaultDataSource` (`packages/tzinfo/lib/data-source.ts`)
  needs `tzinfo/data` loaded (`rbRequireLoaded`), which only
  `RubyDataSource.load()` (`lib/data-sources/ruby-data-source.ts`) does, async,
  from `TZInfo.loadPath`. No package seats `@blazetrails/tzinfo/data`'s
  load path or awaits that load.
- Its fallback, `ZoneinfoDataSource`, is unported
  (`tzinfo-zoneinfo-data-source`, ready), so the default raises.
- `@blazetrails/tzinfo/data` is generated into `dist/tzinfo-data` by
  `build:data`; test runs of downstream packages must be able to reach it.
- Consumers that would break: `packages/activesupport/lib/values/time-zone.ts`,
  `packages/et-orbi/lib/zone.ts`, `packages/et-orbi/lib/zones.ts`.

This is the awaited-boot-step shape of CLAUDE.md § "An adapter file is loaded
by an awaited step" (as `nokogiri/extension`, `mail/multibyte/unicode_tables`).

### Operator decision (2026-12-20): static import, not an awaited boot load

trails#11270 tried the awaited boot load and was closed: it broke every
consumer that never boots (CLI, generated apps, CI jobs without `build:data`).
The data is reached by a **static import** instead, as Ruby's
`require 'tzinfo/data'` is synchronous: importing the tzinfo data entry seats
`RubyDataSource` with its definition modules already loaded, so
`Timezone.get` answers synchronously in any process, booted or not. Watch
module size and import time; splitting into per-region modules later is
allowed if it matters.

## Acceptance criteria

- [ ] `@blazetrails/tzinfo/data` is reached through a static import (no awaited
      boot step), and `DataSource.get()` answers a `RubyDataSource` in any
      process that imports tzinfo, booted or not: activesupport, et-orbi,
      the CLI and generated apps.
- [ ] The generated data is available wherever those packages build and test
      (`build:data` runs as part of the build, or the data is checked in), so a
      CI job that skips it does not fail.
- [ ] With that in place `tzinfo-timezone-get-over-data-source` can switch
      `get` / `allIdentifiers` without breaking them.
