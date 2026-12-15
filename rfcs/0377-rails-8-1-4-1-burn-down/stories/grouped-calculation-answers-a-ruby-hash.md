---
title: "grouped-calculation-answers-a-ruby-hash"
status: in-progress
updated: 2026-12-15
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps:
  - rails-8-1-4-1-activerecord-associations
deps-rfc: []
est-loc: null
priority: null
pr: trails#11468
claim: "2026-12-15T16:09:43Z"
assignee: "grouped-calculation-answers-a-ruby-hash"
blocked-by: null
closed-reason: null
---

## Context

`execute_grouped_calculation` builds its result with `hash_rows.each_with_object({})`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation/calculations.rb`), a Ruby Hash
whose array keys (multi-column `group`) are looked up by `eql?`. trails builds a native `Map`
(`packages/activerecord/lib/relation/calculations.ts`, the `eachWithObject(hashRows, new Map(...))`
in the grouped-calculation body), so `counts.get([1, 2])` misses an array key by identity.

`CounterCache.reset_counters` (`counter_cache.rb:72-79`) reads `counts[id]` with a CPK id; its
port (`packages/activerecord/lib/counter-cache.ts`, `resetCounters`) copies the Map into a
ruby-compat `Hash` first, receipted `@inventedArm for — CONVERGEABLE` against this story.

Switching the result to ruby-compat `Hash` was tried: ~10 `calculations.test.ts` tests compare
the result with `toEqual(new Map(...))` and need converging with it.

## Acceptance criteria

- [ ] The grouped calculation answers a ruby-compat `Hash`, as Rails answers a Hash.
- [ ] The tests comparing against `new Map(...)` are converged.
- [ ] `resetCounters` reads `counts.get(id)` directly and its `@inventedArm` receipt is removed.
