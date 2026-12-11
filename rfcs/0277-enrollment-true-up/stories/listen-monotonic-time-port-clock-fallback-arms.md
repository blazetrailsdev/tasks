---
title: "listen-monotonic-time-port-clock-fallback-arms"
status: draft
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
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

`Listen::MonotonicTime` (`vendor/listen/v3.9.0/lib/listen/monotonic_time.rb:5-25`) picks
its `now` body at load time from `defined?(Process::CLOCK_MONOTONIC)` /
`defined?(Process::CLOCK_MONOTONIC_RAW)`, falling back to `Time.now.to_f`.
`packages/listen/lib/monotonic-time.ts` ports only the `CLOCK_MONOTONIC` arm.

`vendor/listen/v3.9.0/spec/lib/listen/monotonic_time_spec.rb` covers the other two arms
by `hide_const` + reloading the file. They are parked as `it.skip` in
`packages/listen/test/listen/monotonic-time.test.ts` (trails#11362):
"when CLOCK_MONOTONIC not defined but CLOCK_MONOTONIC_RAW defined" and
"when neither CLOCK_MONOTONIC nor CLOCK_MONOTONIC_RAW defined".

## Acceptance criteria

- `MonotonicTime.now` ports all three Ruby arms in Rails' order, selected as
  Ruby selects them, against ruby-compat `Process` constants
  (`CLOCK_MONOTONIC_RAW` and `Time.now` arms included).
- A test can hide `Process.CLOCK_MONOTONIC` / `CLOCK_MONOTONIC_RAW` and
  re-evaluate the module (e.g. `vi.resetModules` + dynamic import), so both
  skipped specs run with the Rails assertions.
- The two `it.skip` rows are unskipped.
