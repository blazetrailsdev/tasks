---
title: "redis-client: port Pooled"
status: draft
updated: 2026-12-22
rfc: "0408-redis-client-gem-port"
cluster: redis-client-extras
packages: [redis-client]
deps: [redis-client-pipelined-multi-and-pubsub]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pooled.rb` (104 lines), over `@blazetrails/connection-pool`, with `Config#new_pool` (`config.rb:168`).

## Acceptance criteria

- [ ] The file is ported, including `with(deadline:)` capping the checkout timeout and raising `DeadlineExceededError`.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
