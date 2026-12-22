---
title: "redis: distributed transactions test uses Ruby's locals and no extra helper"
status: in-progress
updated: 2026-12-22
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11711
claim: "2026-12-22T15:44:48Z"
assignee: "redis-blmovem-port"
blocked-by: null
closed-reason: null
---

## Context

`packages/redis/test/distributed/transactions.test.ts` departs from `vendor/redis/v6.1.1/test/distributed/transactions_test.rb` in two places. From the review of trails#11687.

- `setFromAnotherClient` is a helper Ruby does not have. `transactions_test.rb:159,181` inline `Redis.new(OPTIONS).set("{qux}foo", 2)`.
- `assertUnwatchesOtherNodeAfter` holds an `other` client where Ruby holds the `other_db` local (`transactions_test.rb:224`) and builds `Redis.new(OPTIONS.merge(db: other_db))` at each use (`:240,249`), the last guarded by `if other_db`.

## Acceptance criteria

- [ ] `setFromAnotherClient` is gone and its two callers inline the client.
- [ ] `assertUnwatchesOtherNodeAfter` uses `otherDb` as Ruby does, including the guard.
