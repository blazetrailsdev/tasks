---
title: "redis-client: port pipelined, multi and pubsub"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-core
packages: [redis-client]
deps: [redis-client-common-and-call]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

The second half of `lib/redis_client.rb`: `pubsub` (`:353`), `pipelined` (`:516`), `multi` (`:534`), and the `PubSub`, `Multi` and `Pipeline` classes (`:578-737`).

## Acceptance criteria

- [ ] The listed members are ported, including `pipelined(exception: false)`, `multi(watch:)` and the retry rules in `_retryable?`.
- [ ] With the two core stories in, `parity:api` lists no member of `redis_client.rb` as missing.
