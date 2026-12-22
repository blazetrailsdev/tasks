---
title: "redis-client: port Pooled and PIDCache"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: redis-client-extras
packages: [redis-client]
deps: [redis-client-pipelined-multi-and-pubsub]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pooled.rb` (104 lines), over `@blazetrails/connection-pool`, and `pid_cache.rb` (34). Node has no `Process.fork`, so `PIDCache` takes the branch Ruby takes on a platform without it.

## Acceptance criteria

- [ ] Both files are ported, including `with(deadline:)` capping the checkout timeout and raising `DeadlineExceededError`.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
