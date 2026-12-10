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

trails#11331 converged most of the reaper tick on Rails (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool/reaper.rb:56-124`). Refs are pruned under `@mutex`, the per-pool work runs outside it under `reaper_lock`, and `discard_pool` and `pools` are ported. Two items remain:

- **The `spawn_thread` body pin.** The tick still lacks `prepopulate`, `retire_old_connections`, `keep_alive` and `preconnect` (receipted `CONVERGEABLE reaper-pool-maintenance-calls`). So `reaper.rb:spawn_thread` keeps its bump-ledger row until that story lands.
- **`Thread#kill` on the browser `fallback` async-context adapter.** `fork` restores the thread seat once the body has returned its promise (`packages/ruby-compat/lib/async-context-adapter.ts`, around lines 115-125). From the reaper's second `rbFSleep(t)` onward, `Thread.current()` may therefore read `Thread.main`, so `kill` cannot interrupt the sleep. That matters now: `Reaper.discardPool` deletes `_pools[frequency]` from outside the thread, so a reaper that survives its kill would read `undefined` at its next tick. On Node, a kill landing outside a sleep is raised at the next `rbFSleep`, before the tick. This is unrun on the fallback adapter.

## Acceptance criteria

- Once `reaper-pool-maintenance-calls` lands, `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin connection_adapters/abstract/connection_pool/reaper.rb --method spawn_thread` clears the ledger row.
- A test on the `fallback` adapter shows that `Thread#kill` stops a reaper past its first tick, or a ruby-compat story is filed for the adapter's seat restore.
