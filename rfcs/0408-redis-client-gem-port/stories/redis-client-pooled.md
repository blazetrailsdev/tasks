---
title: "redis-client: port Pooled"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-extras
packages: [redis-client]
deps: [redis-client-pipelined-multi-and-pubsub]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

`pooled.rb` (104 lines), over `@blazetrails/connection-pool`, with `Config#new_pool` (`config.rb:168`).

## Acceptance criteria

- [ ] The file is ported, including `with(deadline:)` capping the checkout timeout and raising `DeadlineExceededError`.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
