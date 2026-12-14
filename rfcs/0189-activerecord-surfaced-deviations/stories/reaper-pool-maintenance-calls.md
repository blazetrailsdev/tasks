---
title: "Port Rails 8 pool maintenance (prepopulate, retire_old_connections, keep_alive, preconnect) for the reaper tick"
status: draft
updated: 2026-12-10
rfc: "0189-activerecord-surfaced-deviations"
cluster: null
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails 8's reaper tick runs six maintenance calls on every maintainable pool under `pool.reaper_lock` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool/reaper.rb:111-121`): `reap`, `flush`, `prepopulate`, `retire_old_connections`, `keep_alive` and `preconnect`. trails' `ConnectionPool` (`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts`) has only `reap` and `flush`. `Reaper.spawnThread` (`connection-pool/reaper.ts`) carries a `@missingRailsCall ... CONVERGEABLE reaper-pool-maintenance-calls` tag for each of the other four.

trails#11331 ported `@min_connections` (with `HashConfig#min_connections`, `hash_config.rb:80-82`), `@activated`, `activate` / `activated?` (`connection_pool.rb:304`, `:344-350`), both arms of `maintainable?` (`:580-584`), and `disconnect`'s `@activated = false`. Nothing sets `@activated` to true yet, so `maintainable?`'s `activated? && @min_connections > 0` arm is unreachable. Rails sets it in `try_to_checkout_new_connection` (`:1241-1243`), which also needs `@original_context` (`:305`).

What needs porting, at the Rails names:

- Pool state set in `initialize` (`connection_pool.rb:265-266`, `:305`): `@max_age`, `@keepalive` from `db_config` with the matching `HashConfig` readers, and `@original_context`.
- `try_to_checkout_new_connection`'s `@activated = true` (`:1241-1243`).
- `prepopulate` (`:785-804`), `retire_old_connections` (`:806-814`), `preconnect` (`:819-831`), `keep_alive` (`:836-847`), `recycle!`, and the private `sequential_maintenance` they share.
- Adapter support: `connection_age`, `pool_jitter`, `allow_preconnect`, `force_retirement` and `verified?` on `AbstractAdapter`.
- `try_to_checkout_new_connection`'s block form, which `prepopulate` uses.

## Acceptance criteria

- Each method ported line for line at its Rails name, with Rails' tests for it ported (`connection_pool_test.rb`: prepopulate, max_age, keepalive and preconnect cases).
- The tick calls all six under `reaper_lock`, and every `reaper-pool-maintenance-calls` receipt is removed.
