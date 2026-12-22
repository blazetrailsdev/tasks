---
title: "redis-scan-each-answers-an-enumerator"
status: in-progress
updated: 2026-12-22
rfc: "0373-redis"
cluster: null
packages: ["redis"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11711
claim: "2026-12-22T16:18:37Z"
assignee: "redis-scan-each-answers-an-enumerator"
blocked-by: null
closed-reason: null
---

## Context

`scan_each`, `hscan_each` and `sscan_each` begin `return to_enum(...) unless block_given?` (`vendor/redis/v6.1.1/lib/redis/commands/keys.rb`, `commands/hashes.rb:355`, `commands/sets.rb:269`). The ports in `packages/redis/lib/commands/{keys,hashes,sets}.ts` (`scanEach`, `hscanEach`, `sscanEach`) require a block and drop that arm. `zscanEach` in `commands/sorted-sets.ts` has it (trails#11433) and is the shape to follow.

## Acceptance criteria

- `scanEach`, `hscanEach` and `sscanEach` answer `toEnum(this, ...)` without a block, and their `Distributed` delegations pass it through.
- `packages/redis/test/redis/commands.trails.test.ts` covers each blockless call.
