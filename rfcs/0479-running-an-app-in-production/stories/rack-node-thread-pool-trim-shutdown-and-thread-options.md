---
title: "The server honours its configured thread counts, and shuts its thread pool down"
status: in-progress
updated: 2027-01-01
rfc: "0479-running-an-app-in-production"
cluster: server
packages: ["rackup"]
deps: ["vendor-puma-for-rackup-cluster-citations"]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12184
claim: "2027-01-01T20:51:39Z"
assignee: "pg-hex-hostaddr-and-tls-reset-message"
blocked-by: null
closed-reason: null
---

## Context

trails#10489 put `Rack::Handler::Node` (`packages/rackup/lib/handler/node.ts`, `_ThreadPool`) on a pool shaped like `Puma::ThreadPool` (puma 8.0.2 `lib/puma/thread_pool.rb`). It ports `initialize` (`:86-142`), `spawn_thread` (`:188-258`) and `<<` (`:335-352`) only. `min` / `max` are hard-coded to 0 / 5 (`configuration.rb:157-158`). Nothing is wired to `trails server -t` / `--threads`. `trim` (`:366`), `reap` (`:378`), `auto_trim!` / `auto_reap!` (`:416-425`) and `shutdown` (`:444-500`) are not ported, and `Node.shutdown` never closes the pool's `todo`.

## Acceptance criteria

- `trim`, `shutdown` (closing `todo` and joining the processors) and `auto_trim!` are ported with Puma's names and control flow.
- `Node.shutdown` shuts the pool down.
- Min and max threads come from the server options instead of literals.
- A server whose `config/puma.ts` calls `threads(1, 20)` runs 20 slow requests at once, in one process and in a cluster worker.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Ran: `threads(1, 20)` on the DSL is stored, and the handler's pool still has a minimum of 0 and a maximum of 5 (`packages/rackup/lib/handler/node.ts:162`).

This is worse than the text says. The generated `config/puma.ts` calls `this.threads(TRAILS_MAX_THREADS ?? 3, …)`, so every app has a setting that does nothing. Fix that part first.
