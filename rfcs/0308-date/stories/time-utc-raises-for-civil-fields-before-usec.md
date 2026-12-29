---
title: "time-utc-raises-for-civil-fields-before-usec"
status: draft
updated: 2026-12-29
rfc: "0308-date"
cluster: null
packages: []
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

`time_arg` (`vendor/ruby/v3.3.11/time.c:3182-3227`) converts and range-checks year, mon, mday, hour, min and sec,
in that order, before it calls `usec2subsecx` on the seventh argument. `Time.utc` and `Time.mktime`
(`packages/date/lib/time.ts`) convert `usec` and `sec` before the constructor sees any field, so a call
with two bad arguments raises the wrong error (trails#12014, review finding 3).

`Time.utc(2000, 99, 1, 0, 0, 0, "x")` raises `ArgumentError: argument out of range` on ruby 3.3.11. trails
raises `invalid value for Integer(): "x"`.

## Acceptance criteria

- [ ] `Time.utc` and `Time.mktime` with a bad civil field and a bad `usec` raise the civil field's error, with the class and message ruby 3.3.11 prints.
- [ ] A test covers a bad month, day, hour, minute and second, each beside a bad `usec`.
- [ ] `Time.xmlschema` is no slower than before the change, measured on alternated builds.
