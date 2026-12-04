---
title: "counter-cache-column-predicate-order-flake"
status: in-progress
updated: 2026-12-04
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11098
claim: "2026-12-04T16:46:28Z"
assignee: "counter-cache-column-predicate-order-flake"
blocked-by: null
closed-reason: null
---

## Context

`CounterCacheTest > counter_cache_column?`
(`packages/activerecord/test/cases/counter-cache.test.ts:710-713`) failed on
the Active Record SQLite Tests (3) lane of trails#11092
(run 47365988775, job 145159484453): `Person.isCounterCacheColumn("cars_count")`
answered `false` ("expected false to be truthy"). The PR touched only
ruby-compat (JSON, sin/cos, inspect, Shellwords, URI class paths, fuzz
harness). The test passes in isolation and the whole file (55 tests) passes
locally.

Rails' test (`vendor/rails/v8.0.5.2/activerecord/test/cases/counter_cache_test.rb`,
`test "counter_cache_column?"`) relies on `Car`'s `belongs_to :person,
counter_cache: true` having registered `cars_count` on `Person`
(`activerecord/lib/active_record/associations/builder/belongs_to.rb`,
`add_counter_cache_methods` / `_counter_cache_columns`). The suspicion is
order dependence: in a shared vitest worker, `Person`'s counter-cache
columns read before `Car`'s association is defined, or a sibling file
resets `Person`'s class state.

## Acceptance criteria

- [ ] Reproduce the failure (shard 3 file order, or `--sequence.shuffle` with the lane's seed).
- [ ] Fix the root cause so `isCounterCacheColumn` sees `Car`'s counter cache regardless of file order, as Rails' load of the `Car` model guarantees.
- [ ] The test passes in the shard-3 order.
