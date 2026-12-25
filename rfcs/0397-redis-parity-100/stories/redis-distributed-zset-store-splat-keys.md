---
title: "redis: converge Distributed zinterstore/zunionstore/zdiffstore to splat keys"
status: done
updated: 2026-12-25
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11836
claim: "2026-12-25T01:44:37Z"
assignee: "redis-distributed-zset-store-splat-keys"
blocked-by: null
closed-reason: null
---

## Context

`Distributed#zinterstore`, `#zunionstore` and `#zdiffstore` in `packages/redis/lib/distributed.ts` (around lines 889, 903 and 923) take the keys as one array. Ruby takes a splat:

- `vendor/redis/v6.1.1/lib/redis/distributed.rb:1117`: `def zinterstore(destination, *keys, **options)`
- `distributed.rb:1133`: `def zunionstore(destination, *keys, **options)`
- `distributed.rb:1150`: `def zdiffstore(destination, *keys, **options)`, which also forwards `**options`; the port drops them.

Each body runs `keys.flatten!(1)`, then `ensure_same_node(cmd, [destination].concat(keys))`, then `node.<cmd>(destination, keys, **options)`. Today `r.zunionstore("d", "a", "b")` treats `"a"` as the keys array and throws at `.flat`. trails#11672 and trails#11802 already converged `zinter`, `zunion` and `zdiff` in the same file; the store forms were left.

The node-side methods (`sorted_sets.rb`, `_zsets_operation_store(cmd, destination, keys, ...)`) take an array in Ruby too, so they stay.

## Acceptance criteria

- [ ] `Distributed#zinterstore`, `#zunionstore` and `#zdiffstore` take `(destination, ...keys)`, pop the trailing options as `zinter` does, flatten one level and forward the options.
- [ ] Both `zunionstore("d", "a", "b", { weights: [2, 1] })` and `zunionstore("d", ["a", "b"])` work, with a trails-only test for each command.
- [ ] The redis tests stay green.
