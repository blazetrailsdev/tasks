---
title: "redis-hgetex-hsetex-gem-order"
status: closed
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Shipped with redis-hash-member-order-and-redundant-casts after all: that PR dropped the hybrid search classes instead, so the member order fits in it."
---

## Context

Split from `redis-hash-member-order-and-redundant-casts`, whose PR reached the LOC ceiling. That PR dropped the redundant casts; the member order is left.

`packages/redis/lib/commands/hashes.ts` defines `hgetex` (`:181`) and `hsetex` (`:215`) after `hscanEach`. The gem has both between `hgetdel` and `hexists` (`vendor/redis/v6.1.1/lib/redis/commands/hashes.rb:173`, `:199`, `:240`, `:267`). Every other member already sits in gem order.

## Acceptance criteria

- [ ] `hgetex` and `hsetex`, each with its JSDoc tag, sit between `hgetdel` and `hexists` in `hashes.ts`, with no change to either body.
