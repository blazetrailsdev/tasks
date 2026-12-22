---
title: "TimeZone.load_country_zones reads TZInfo::Country, deleting the Intl lookup and its tables"
status: in-progress
updated: 2026-12-22
rfc: "0231-tzinfo-to-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11717
claim: "2026-12-22T17:44:37Z"
assignee: "tzinfo-timezone-reads-the-data-source"
blocked-by: null
closed-reason: null
---

## Context

`TimeZone.load_country_zones` in Rails reads
`TZInfo::Country.get(code).zone_identifiers` and `flat_map`s it
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/values/time_zone.rb:274-286`).

`loadCountryZones` (`packages/activesupport/lib/values/time-zone.ts:684`) reads
`new Intl.Locale("und-" + code).getTimeZones()` instead, then corrects the answer
with two hand-kept tables Rails does not have: `CANONICAL_ZONE_IDENTIFIERS`
(`:190`) and `COUNTRY_ZONE_IDENTIFIER_ADDITIONS` (`:314`).

The reason is gone. `Country` is ported (`packages/tzinfo/lib/country.ts`), and
since trails#11704 `Timezone.get` reads the same `RubyDataSource`, so one
tzinfo-data answers both the country's identifiers and the zones.

This makes `canonical-zone-identifiers-guard-reads-the-pre-move-path` (0299)
moot: it repairs the guard over a table this story deletes.

## Acceptance criteria

- [ ] `loadCountryZones` is Rails' body over `Country.get(code).zoneIdentifiers()`,
      and an unknown code raises `InvalidCountryCode` from `Country.get`.
- [ ] `CANONICAL_ZONE_IDENTIFIERS`, `COUNTRY_ZONE_IDENTIFIER_ADDITIONS`, the
      `Intl.Locale#getTimeZones` declaration,
      `scripts/generate-canonical-zone-identifiers.ts` and its test are deleted,
      with the test's CI entry.
- [ ] The country and US zone tests in `packages/activesupport/test` stay green.
- [ ] `canonical-zone-identifiers-guard-reads-the-pre-move-path` is closed.
