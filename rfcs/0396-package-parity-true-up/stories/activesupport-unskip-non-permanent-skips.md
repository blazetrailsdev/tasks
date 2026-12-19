---
title: "activesupport: un-skip 3 non-permanent skipped tests"
status: blocked
updated: 2026-12-19
rfc: "0396-package-parity-true-up"
cluster: activesupport-tests
packages:
  - "activesupport"
deps: []
deps-rfc: []
est-loc: 45
priority: null
pr: trails#11580
claim: "2026-12-19T19:25:58Z"
assignee: "activesupport-api-missing-inflector-inflections-and-more"
blocked-by: "time-date-class-methods-allocate-receiver-subclass: time helper travel with time subclass needs DateSubclass.today/DateTimeSubclass.now to allocate the receiver subclass; the two mem-cache skips shipped in trails#11580"
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package activesupport` on `3d2c9df2a7`).

- `cache/stores/mem_cache_store_test.rb → packages/activesupport/test/cache/stores/mem-cache-store.test.ts:`
  - L223: raw values with marshal
  - L288: local cache raw values with marshal
- `time_travel_test.rb → packages/activesupport/test/time-travel.test.ts:`
  - L576: time helper travel with time subclass

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package activesupport` shows no non-permanent skips in these files.
