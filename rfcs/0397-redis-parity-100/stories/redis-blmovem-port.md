---
title: "redis: port blmovem (client + Distributed)"
status: in-progress
updated: 2026-12-22
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11711
claim: "2026-12-22T15:44:48Z"
assignee: "redis-blmovem-port"
blocked-by: null
closed-reason: null
---

## Context

`blmovem` is not ported. trails#11672 added `lmovem` (`packages/redis/lib/commands/lists.ts`, `packages/redis/lib/distributed.ts`), but not its blocking twin:

- `vendor/redis/v6.1.1/lib/redis/commands/lists.rb:~100`: `blmovem(source, destination, where_source, where_destination, timeout:, count:, exactly:, order:)`. It calls `_normalize_move_wheres`, then `_movem_amount_args`, then `send_blocking_command`.
- `vendor/redis/v6.1.1/lib/redis/distributed.rb:637`: `ensure_same_node(:blmovem, [source, destination])`.
- It is exercised by `vendor/redis/v6.1.1/test/lint/blocking_commands.rb`.

## Acceptance criteria

- [ ] `Lists.blmovem` mirrors lists.rb and reuses `_normalizeMoveWheres` / `_movemAmountArgs`.
- [ ] `RedisDistributed#blmovem` mirrors distributed.rb:637.
- [ ] Port the lint `blmovem` tests that the `redis:7` service can run, or put the Redis 8.9 version gate on them.
