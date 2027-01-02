---
title: "rack-node-force-shutdown-after-and-reap"
status: in-progress
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12210
claim: "2027-01-02T10:51:40Z"
assignee: "pg-parameter-statuses-survive-a-passed-over-host"
blocked-by: null
closed-reason: null
---

## Context

`_ThreadPool` in `packages/rackup/lib/handler/node.ts` ports `trim`, `auto_trim!`, `reap` and the `timeout == -1` arm of `shutdown` from `vendor/puma/v8.0.2/lib/puma/thread_pool.rb:366-500`. These parts of that file are not ported:

- `shutdown(timeout)` for any other timeout (`:444-500`): join for `timeout` seconds, raise `ForceShutdown` in the threads inside `with_force_shutdown` (`:431`), join for `SHUTDOWN_GRACE_TIME`, then kill and join for 1 second. `lib/puma/server.rb:638` passes `options[:force_shutdown_after]`, default -1 (`lib/puma/configuration.rb:145`), and the DSL has no `forceShutdownAfter` (`packages/rackup/lib/dsl.ts`). So a request that never finishes holds SIGTERM open until the process is killed from outside.
- `auto_reap!` (`:421`), started by `lib/puma/server.rb:275`. `reap` runs only at shutdown, so a pool thread that is killed while the server is running keeps its slot in `spawned`.

## Acceptance criteria

- [ ] `force_shutdown_after` is a config file setting, and `shutdown(timeout)` follows Puma's join, `ForceShutdown`, grace and kill steps.
- [ ] A test: with `forceShutdownAfter(1)`, a server whose app never answers exits after SIGTERM.
- [ ] `auto_reap!` is ported, and a test shows that a pool thread killed while the server is running is replaced.
- [ ] `_ThreadPool` declares its methods in Puma's order: `spawnThreadIfNeeded` comes between `push` and `trim` (`vendor/puma/v8.0.2/lib/puma/thread_pool.rb:354`).
