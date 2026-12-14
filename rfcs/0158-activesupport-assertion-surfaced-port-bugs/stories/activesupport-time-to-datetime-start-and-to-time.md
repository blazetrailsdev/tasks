---
title: "Time#to_datetime has no start; Time#to_time returns a Temporal"
status: done
updated: 2026-12-14
rfc: "0158-activesupport-assertion-surfaced-port-bugs"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 10
pr: trails#11417
claim: "2026-12-13T23:26:08Z"
assignee: "activesupport-time-to-datetime-start-and-to-time"
blocked-by: null
closed-reason: null
---

## Context

Parked `to datetime` in `packages/activesupport/src/core-ext/time-ext.test.ts` with its final Rails assertion `assert_equal ::Date::ITALY, Time.utc(...).to_datetime.start` (`time_ext_test.rb:885-894`). `Time#toDatetime` (`packages/date/src/time.ts:1308`) returns a `Temporal.PlainDateTime | ZonedDateTime`, which has no `start`. The other listed rows for this area (`to date`, `to time`, `rfc3339 with fractional seconds`) already report 0 mismatches after the earlier PR, so only `to datetime` is parked.

## Acceptance criteria

- `Time#to_datetime` returns a `DateTime` with Ruby's default `start`; test un-skipped.
