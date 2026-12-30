---
title: "rack-attack-specs-straddle-a-period-boundary"
status: done
updated: 2026-12-30
rfc: "0336-rack-attack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12065
claim: "2026-12-30T14:00:24Z"
assignee: "rack-attack-specs-straddle-a-period-boundary"
blocked-by: null
closed-reason: null
---

## Context

`Leaf Tests` went red on main @9f96f3b0 because the two requests in
`packages/rack-attack/test/rack-attack-instrumentation-spec.test.ts` straddled
a minute boundary. `Rack::Attack::Cache` puts `epoch / period` in the key
(`packages/rack-attack/lib/attack/cache.ts:95`), so the counter restarted at 1
and the second request got 200 instead of 429. Story `red-9f96f3b0` fixed that
spec by wrapping the requests in `withinSamePeriod`
(`packages/rack-attack/test/support/freeze-time-helper.ts`, rack-attack's
`spec/support/freeze_time_helper.rb:6`).

These specs, read while fixing it, also make requests that must share a period
without freezing time, so they can fail the same way:

- `test/acceptance/throttling-spec.test.ts`: "allows one request per minute by IP",
  "supports limit to be dynamic", "notifies when the request is throttled"
- `test/acceptance/track-throttle-spec.test.ts`
- `test/acceptance/customizing-throttled-response-spec.test.ts`: all three tests
- `test/acceptance/cache-store-config-for-throttle-spec.test.ts`: "works with any
  object that responds to #increment"
- `test/acceptance/cache-store-config-with-trails-spec.test.ts`: "works when
  Rails.cache is set"
- `test/acceptance/fail2ban-spec.test.ts` and `allow2ban-spec.test.ts`
  (`findtime: 30`, so two boundaries a minute)
- `test/fail2ban-spec.test.ts` and `test/allow2ban-spec.test.ts`: `countKey()`
  also reads the clock after the requests
- `test/fail2ban.trails.test.ts` (`findtime` of 10 minutes)

`test/acceptance/cache-store-config-for-fail2ban-spec.test.ts` and
`cache-store-config-for-allow2ban-spec.test.ts` use `findtime: 30` too and were
not read in full; check them.

## Acceptance criteria

- Every rack-attack test whose requests must land in one period or findtime
  window makes them, and computes any period-derived key, inside
  `withinSamePeriod`.
- A `timeTravel` block stays outside the frozen block: `travelTo` does not nest.
- Test names, assertions and their order are unchanged.
