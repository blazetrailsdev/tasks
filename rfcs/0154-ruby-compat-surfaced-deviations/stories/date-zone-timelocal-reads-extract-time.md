---
title: "date-zone-timelocal-reads-extract-time"
status: draft
updated: 2026-12-07
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: ["date"]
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

`Time#zoneTimelocal` (`packages/date/lib/time.ts:1545-1549`) reads the result of `zone.localToUtc(tm)` with a `Temporal.ZonedDateTime | Temporal.Instant` arm (`.epochNanoseconds`). MRI's `zone_timelocal` (`vendor/ruby/v3.3.11/time.c:2388`) hands that result to `extract_time` (`time.c:2290-2315`), which accepts three kinds of value: a Time; a Struct, read through `to_i`; or any other object, read through `to_i`. Since trails#11095, tzinfo's `localToUtc` returns a Time, DateTime or Timestamp and never a Temporal value. No zone in the repo returns one, so the Temporal arm is invented and has nothing that produces it.

## Acceptance criteria

- [ ] `zoneTimelocal` reads the `localToUtc` result as `extract_time` does: a `Time` arm, and otherwise `to_i` (`rb_Integer`).
- [ ] The Temporal arm is removed.
- [ ] The `time.trails.test.ts` `zone_timelocal` tests still pass.
