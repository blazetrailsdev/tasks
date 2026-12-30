---
title: "rack-attack: freeze keeps the sub-second time, as Timecop.freeze does"
status: draft
updated: 2026-12-30
rfc: "0336-rack-attack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/rack-attack/test/support/freeze-time-helper.ts:4` `freeze` calls
`travelTo(time)`, which sets `usec` to 0 unless `withUsec: true` is passed
(`packages/activesupport/lib/testing/time-helpers.ts`, `travelTo`). Upstream's
`within_same_period` is `Timecop.freeze(&block)`
(`vendor/rack-attack/v6.8.0/spec/support/freeze_time_helper.rb:6-8`), and Timecop
keeps the fraction: `TimeStackItem#parse_time` returns the `Time` it was given, or
`time_klass.now` (timecop 0.9.12, `lib/timecop/time_stack_item.rb`).
`timeTravel(<number>)` in the same file already passes `withUsec: true`.

The lost fraction shortens a real deadline in "doesn't leak keys"
(`packages/rack-attack/test/support/cache-store-helper.ts`, upstream
`spec/support/cache_store_helper.rb:70`). The key is written inside
`withinSamePeriod` with `period: 1`, so its TTL is 2 seconds, and it is read back
on the real clock. Upstream that read has 2 seconds. Here the write is stamped up
to 1 second in the past, so the read can have as little as 1 second, and a CI
runner that stalls for that long fails the test. No CI failure from this has been
seen; it was found while fixing the period-boundary races in trails#12065.

## Acceptance criteria

- `freeze` keeps the sub-second part of the time it is given, as `Timecop.freeze`
  does: `travelTo(time, { withUsec: true })`.
- The rack-attack specs pass, with test names and assertions unchanged.
