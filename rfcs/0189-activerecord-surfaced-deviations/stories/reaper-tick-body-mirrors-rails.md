---
title: "reaper-tick-body-mirrors-rails"
status: draft
updated: 2026-12-10
rfc: "0189-activerecord-surfaced-deviations"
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

`Reaper.spawnThread` (`packages/activerecord/lib/connection-adapters/abstract/connection-pool/reaper.ts`) diverges from Rails' tick body, `vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool/reaper.rb:91-124`:

- Rails' `@mutex.synchronize` only prunes refs and handles the empty-refs teardown. It then runs the per-pool work outside the mutex, through `pools(refs)` and `pool.reaper_lock do ... end`. trails runs `reap` / `flush` inside `Reaper.mutex.synchronize`.
- The tick calls only `reap` and `flush`. Rails' tick also calls `prepopulate`, `retire_old_connections`, `keep_alive` and `preconnect`.
- `spawn_thread` has a row in the bump ledger (`body-pins`). trails#11323 converged `sleep t` (`rbFSleep`) but did not re-pin, because the rest of the tick body still diverges.

There is a related gap on the browser `fallback` async-context adapter (review question on trails#11323). `fork` restores the thread seat once the body has returned its promise. From the second `rbFSleep(t)` onward, `Thread.current()` may therefore read `Thread.main`. `Thread#kill` then cannot interrupt the reaper's sleep, because the unblocking function is registered on main. This was found by reading the code only and has not been run.

## Acceptance criteria

- The tick body mirrors reaper.rb:91-124 line by line: refs are pruned under `@mutex`, then `pools(refs).each` runs `reaper_lock { reap; flush; prepopulate; retire_old_connections; keep_alive; preconnect }`. Any ConnectionPool method that is missing is ported at its Rails name.
- `Reaper` ports `discard_pool` (reaper.rb:56-70), which removes the pool's ref and, once a frequency has no refs left, deletes its thread and runs `t.kill; t.join`, and `pools(refs = nil)` (reaper.rb:72-84). Both keep their Rails names, and the pool's discard path calls `discard_pool`.
- `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin activerecord/lib/active_record/connection_adapters/abstract/connection_pool/reaper.rb` removes the ledger row.
- A test on the `fallback` adapter shows that `Thread#kill` stops a reaper past its first tick, or a ruby-compat story is filed for the adapter's seat.
