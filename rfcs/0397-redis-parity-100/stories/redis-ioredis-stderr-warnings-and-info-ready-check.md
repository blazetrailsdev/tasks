---
title: "redis: connecting writes no ioredis warning and sends no INFO"
status: in-progress
updated: 2026-12-25
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: [port-redis-client-and-rebase-redis-on-it]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11846
claim: "2026-12-25T05:20:23Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

When a server rejects `HELLO`, `Redis#with_protocol_fallback` writes one warning (`vendor/redis/v6.1.1/lib/redis.rb`, ported in `packages/redis/lib/redis.ts` `withProtocolFallback`). In trails, ioredis writes a second one of its own to stderr first, `[WARN] replyMapping "resp3" was requested, but the server does not support RESP3.`, because `Config#ioredisOptions` in `packages/redis/lib/client.ts` sets `replyMapping: "resp3"`. The ported test `warns once when falling back to resp2` (`vendor/redis/v6.1.1/test/redis/internals_test.rb:27`) misses it because it only counts "falling back to RESP2".

ioredis also sends `INFO` as a ready check, which redis-client never sends (`redis_client.rb:750-790` sends only the prelude), and prints `Skipping the ready check because INFO command fails` for an ACL user without `info`. Seen while running the suite for trails#11711.

## Acceptance criteria

- [ ] The RESP2 fallback writes exactly one warning, the redis-rb one, and a test asserts the whole of stderr.
- [ ] Connecting sends no `INFO`, and an ACL user without `info` connects without a warning.
