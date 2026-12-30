---
title: "Vendor concurrent-ruby so Concurrent::Map is scored, and restore store_computed_value"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/concurrent/map.ts` ports concurrent-ruby 1.3.8's `Concurrent::Map` and `NonConcurrentMapBackend`, but concurrent-ruby is not under `vendor/`, so no gate reads the Ruby side.

The visible cost: `NonConcurrentMapBackend#compute_if_present` calls the private `store_computed_value` (`concurrent/collection/map/non_concurrent_map_backend.rb:53-57`, `:138-145`). trails#12078 ported it as a private `storeComputedValue`, and `parity:api:extra:gate` failed: `ruby-compat internal: mark 751 -> current 752`, because a Rails private is credited only when the mirrored `.rb` is extracted. The helper was folded back into `computeIfPresent`, which is not the gem's decomposition.

The same gap leaves `Concurrent::NULL` (`concurrent/constants.rb`) as a private const of `map.ts`, and lets `get` (`concurrent/map.rb:147-159`), `fetch_or_store` (`:205-209`) and `delete` drift with no check. The fidelity of the file rests on reviewers reading an installed gem.

## Acceptance criteria

- [ ] concurrent-ruby 1.3.8 is vendored as the other gems are (`vendor/README.md`), limited to the files ruby-compat ports.
- [ ] The files under `packages/ruby-compat/lib/concurrent/` are paired with their `.rb`, so a gem private is credited and not counted as an unbacked internal.
- [ ] `computeIfPresent` calls a separate `storeComputedValue`, as `non_concurrent_map_backend.rb:53-57` does, with the `internal` mark not raised.
- [ ] Citations in `map.ts` that say "concurrent-ruby, not vendored" name the vendored path.
