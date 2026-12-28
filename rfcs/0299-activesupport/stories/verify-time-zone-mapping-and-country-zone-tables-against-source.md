---
title: "Nothing checks TimeZone's MAPPING against vendored Rails, or the zone tables against tzdata"
status: draft
updated: 2026-08-13
rfc: "0299-activesupport"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`MAPPING` in `packages/activesupport/lib/values/time-zone.ts:35` is copied by hand from `vendor/rails/v8.1.4.1/activesupport/lib/active_support/values/time_zone.rb`. It had drifted in four places before trails#6457, and no test noticed. The order matters too: `load_country_zones` emits names in `MAPPING` order.

A one-off comparison on 2026-12-27 found all 152 pairs equal and in the same order, so a check would start green. Nothing in the repo makes that comparison.

The two other tables this story covered, `CANONICAL_ZONE_IDENTIFIERS` and `COUNTRY_ZONE_IDENTIFIER_ADDITIONS`, are gone. `countryZones` now reads `Country#zoneIdentifiers` from the ported tzinfo.

## Acceptance criteria

- A check parses `MAPPING` from the vendored Ruby and fails when the TypeScript one differs in key, value or order.
- It runs in CI in a job that has the vendored Rails source.
- A test shows that it fails on a changed pair and on two swapped pairs.
