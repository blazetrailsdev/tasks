---
title: "redis: port the gem's hash, set and sorted set command tests"
status: draft
updated: 2026-12-14
rfc: "0373-redis"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 900
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11433 ported hash, set and sorted set commands to `@blazetrails/redis` but not the gem's tests for them. `packages/redis/test/redis/commands.trails.test.ts` checks the command each method sends; most of the replies were only checked by hand, and the new set commands (`sdiffcard`, `sunioncard`, `saddex`, `sexpire` to `spersist`) have not run against a server.

The upstream suites, under `vendor/redis/v6.1.1/test/`: `lint/hashes.rb`, `lint/sets.rb`, `lint/sorted_sets.rb`, included by `redis/commands_on_{hashes,sets,sorted_sets}_test.rb` and `distributed/commands_on_{hashes,sets,sorted_sets}_test.rb`.

CI runs the redis suites against `redis:7`, so a command newer than Redis 7 needs the gem's version guard (`target_version`) ported, not an unguarded assertion. Plan the split by command type if the port fills more than one PR.

## Acceptance criteria

- The three lint modules and their `redis/` and `distributed/` includers are ported to `packages/redis/test/` under their Rails names and assertions, with the gem's version guards.
- A test for a method `@blazetrails/redis` does not port yet (`redis-multi-element-move-commands`) lands with that method.
- Any reply that differs from the gem's is fixed in `packages/redis/lib/commands/`.
