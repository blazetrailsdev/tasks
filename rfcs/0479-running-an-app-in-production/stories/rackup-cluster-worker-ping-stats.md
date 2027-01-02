---
title: "rackup cluster: carry Puma's stats in the worker ping and port Cluster#stats"
status: in-progress
updated: 2027-01-02
rfc: "0479-running-an-app-in-production"
cluster: server
packages: ["rackup"]
deps: ["rack-node-thread-pool-trim-shutdown-and-thread-options"]
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12210
claim: "2027-01-02T10:51:40Z"
assignee: "pg-parameter-statuses-survive-a-passed-over-host"
blocked-by: null
closed-reason: null
---

## Context

trails#10986 ported Puma's worker check-in, but the ping carries only `p<pid>`.
Puma's stat thread appends the server's stats hash
(`puma-8.0.2/lib/puma/cluster/worker.rb:125-145`: `hsh = @server.stats`, written
as `p<pid>{ "k":v, ... }`), the primary stores it with
`WorkerHandle#ping!(status)` (`cluster/worker_handle.rb:57-86`, `@last_status`),
and `Cluster#stats` (`cluster.rb:274-295`) reports each worker's `started_at`,
`pid`, `index`, `phase`, `booted`, `last_checkin` and `last_status`.
In trails, the primary's monitor loop in `packages/rackup/lib/cluster.ts` parses only the pid,
and the worker loop in `packages/rackup/lib/handler/node.ts` (inside `Node.run`) writes no stats.

## Acceptance criteria

- [ ] The worker writes `p<pid>{ ...stats }` from the Node handler's thread pool
      (`spawned`, `waiting`, `max` → Puma's `running`, `pool_capacity`, `max_threads`, `backlog`).
- [ ] The primary parses the hash into `lastStatus` (Puma's `ping!`).
- [ ] `Cluster#stats` returns Puma's shape.
- [ ] A port of `test_worker_status` / `test_stats` from `test/test_integration_cluster.rb` at v8.0.2.

## Re-checked 2026-12-30

Against trails `b4a4ce85df`. Where this note and the text above disagree, this note is current.

Read: the worker still writes only `p<pid>` (`packages/rackup/lib/handler/node.ts`, in `run`).

The stats come from the thread pool, so it follows the thread pool story.
