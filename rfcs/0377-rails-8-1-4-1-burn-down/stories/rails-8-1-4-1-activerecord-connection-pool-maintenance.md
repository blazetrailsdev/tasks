---
title: "rails-8-1-4-1-activerecord-connection-pool-maintenance"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11533
claim: "2026-12-17T11:51:09Z"
assignee: "generated-authentication-tests-pass-in-a-generated-app"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-connection-pool` (RFC 0377), which re-verified the
config, runtime-registry, test-databases, queue and connects_to files. Left: the pool
maintenance rewrite in v8.1.4.1, whose ledger rows still stand.

- `vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool.rb`
  (+424/-79 vs v8.0.5.2): `max_connections` / `min_connections` / `max_age` / `keepalive`
  readers (`:241-266`, `size` aliased to `max_connections`, nil = unlimited), `activate`,
  `with_pool_transaction_isolation_level`, `release_connection`'s `discarded?` guard,
  `with_connection`'s sticky reset (`:458-470`), `disconnect` under `@reaper_lock`,
  `prepopulate`, `retire_old_connections`, `keep_alive`, `preconnect`, `reaper_lock`,
  `maintainable?`, sequential maintenance, `WeakThreadKeyMap#[]=`, `LeaseRegistry`, `NullPool`
  (`AbstractPool` removed). TS: `packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts`
  (constructor currently reads `this.dbConfig.maxConnections!`, so nil/unlimited is not handled yet).
- `.../connection_pool/reaper.rb`: `discard_pool`, `pools`, `spawn_thread` running
  reap/flush/prepopulate/retire_old_connections/keep_alive/preconnect under `reaper_lock`.
  TS: `connection-pool/reaper.ts`.
- `test_databases.rb`'s `before_fork_hook` / `after_fork_hook` / `run_cleanup_hook` (needs
  `ActiveSupport::Testing::Parallelization` hooks; `parallelize_test_databases` gate).

Tests (v8.1.4.1): `connection_pool_test.rb` (36 added, incl. ConnectionPoolThreadTest
min/max connections, keepalive, max age, preconnect, unlimited connections),
`reaper_test.rb` (3 discard_pool tests), `connection_handler_test.rb`
("clean up connection handler disconnects pools"), `connection_handling_test.rb`
("#with_connection(prevent_permanent_checkout: true) won't clear sticky lease ..."),
`test_databases_test.rb` (2 fork-hook tests).

## Acceptance criteria

- [ ] `connection_pool.rb` and `connection_pool/reaper.rb` ported to v8.1.4.1 and pinned with
      `body-pins.ts --pin <file> --package activerecord`; their ledger rows gone.
- [ ] The listed upstream-added tests ported, or recorded as not ported with a reason.
- [ ] `ConnectionPool` honors `max_connections: nil` / `-1` as unlimited, as Rails does.
