---
title: "Record instantiation and time zone casts"
status: in-progress
updated: 2026-12-23
rfc: "0404-chat-request-path-cost"
cluster: database
packages: [activerecord, activemodel, date]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11752
claim: "2026-12-23T12:34:02Z"
assignee: "masked-csrf-token-unattributed-cost"
blocked-by: null
closed-reason: null
---

## Context

`Base`'s constructor is 2.6% of busy CPU, and `TimeZoneConverter#deserialize` 1.6% (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/persistence.rb:311`, `attribute_methods/time_zone_conversion.rb:13`). In the second, 0.5% is `rbObjIsKindOf` and `classSearchAncestor` on the value and the rest is `Time` and `Rational` arithmetic, one object per operation. `rbObjIsKindOf` under `Duration#value` is another 0.9%.

Measured on the first chat profile (RFC 0381, 2026-12-22; trails `fd602ef16f`, c7i.4xlarge, 25 users; shares are of busy web CPU, and two profiles agree within 0.6 points).

## Acceptance criteria

- [ ] Records instantiated per request are counted on both sides and match
- [ ] A UTC timestamp string is cast without a `Rational` allocation, with sub-second precision kept
- [ ] The class checks take the direct path for a receiver with no included module
- [ ] `scripts/bench/chat/run.sh`'s `PASS=cpu` (or a named micro-benchmark) is quoted before and after
- [ ] Behavior and the Rails citation are unchanged, and any fast path carries its `@perf` receipt
