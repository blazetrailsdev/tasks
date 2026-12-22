---
title: "The CANONICAL_ZONE_IDENTIFIERS guard reads packages/activesupport/src, which no longer exists, and skips in CI"
status: closed
updated: 2026-12-22
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: the guarded table CANONICAL_ZONE_IDENTIFIERS, its generator and the guard test are deleted by trails#11717; TimeZone.loadCountryZones reads TZInfo::Country instead, so there is no guard to repair."
---

## Context

`scripts/generate-canonical-zone-identifiers.test.ts:12-19` builds its path as
`packages/activesupport/src/values/time-zone.ts`. RFC 0223 (trails#9879) moved
the file to `packages/activesupport/lib/values/time-zone.ts`, so the test dies
with `ENOENT` wherever it runs.

CI lists the file in the Unit Tests job (`.github/workflows/ci.yml:815`) and
stays green. The test's `hasTzinfo()` calls `ctx.skip()` when `ruby -e 'require
"tzinfo"'` fails, so the likely cause is that the runner has no `tzinfo` gem;
confirm that first from a Unit Tests log.

The table stands in for the canonicalization `TZInfo::Country#zone_identifiers`
does in Rails' `load_country_zones`
(`vendor/rails/v8.1.4.1/activesupport/lib/active_support/values/time_zone.rb:275`).
While the guard is dead, a tzdata or ICU change can alter what `countryZones`
answers with no red test. On 2026-12-12 the generator's output was identical to
the committed table, so only the guard is broken.

The guard was added by `canonical-zone-identifiers-table-has-no-regeneration-guard`
(trails#6453).

## Acceptance criteria

- The test reads `packages/activesupport/lib/values/time-zone.ts` and passes on
  a machine with the `tzinfo` gem.
- The test runs in at least one CI job rather than skipping, or fails there when
  `tzinfo` is missing.
- Changing one entry of `CANONICAL_ZONE_IDENTIFIERS` turns that CI job red.
