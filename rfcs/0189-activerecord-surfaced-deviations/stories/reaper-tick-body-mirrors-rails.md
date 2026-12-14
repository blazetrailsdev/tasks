---
title: "reaper-tick-body-mirrors-rails"
status: draft
updated: 2026-12-10
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["activerecord"]
deps:
  - fallback-adapter-thread-kill-loses-its-target
  - reaper-pool-maintenance-calls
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
- **`Thread#kill` on the browser `fallback` async-context adapter: reproduced.** In review of trails#11331, `Reaper.discardPool` of the last pool at a frequency did not stop the reaper on that adapter. At its next tick it read the deleted `_pools[frequency]` and `selectBang` threw a `TypeError`. The cause is in ruby-compat: past the body's first await, `Thread.current()` no longer names the reaper's thread. That is filed as `fallback-adapter-thread-kill-loses-its-target` (0154). The tick must not grow a guard that Rails lacks (`reaper.rb:66,98-101`).

## Acceptance criteria

- Once `reaper-pool-maintenance-calls` lands, `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin connection_adapters/abstract/connection_pool/reaper.rb --method spawn_thread` clears the ledger row.
- `fallback-adapter-thread-kill-loses-its-target` lands, with its activerecord test showing the reaper never ticks again after `discardPool`.
