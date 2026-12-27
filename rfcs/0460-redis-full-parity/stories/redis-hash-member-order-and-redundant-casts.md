---
title: "redis: put hgetex and hsetex in gem order and drop Distributed's redundant casts"
status: in-progress
updated: 2026-12-27
rfc: "0460-redis-full-parity"
cluster: redis-commands
packages: ["redis"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11943
claim: "2026-12-27T17:01:00Z"
assignee: "redis-hash-member-order-and-redundant-casts"
blocked-by: null
closed-reason: null
---

## Context

Two leftovers in `packages/redis/lib`, still true on trails `ab76a2ac95`:

- `commands/hashes.ts` defines `hgetex` (`:181`) and `hsetex` (`:215`) after `hscanEach`. The gem has both between `hgetdel` and `hexists` (`vendor/redis/v6.1.1/lib/redis/commands/hashes.rb:173`, `:199`, `:240`, `:267`).
- `distributed.ts` casts 129 one-line delegations with `as ReturnType<Redis["x"]>`, and eslint reports 134 `no-unnecessary-type-assertion` warnings in the file.

This goes first because five later stories add delegations to `distributed.ts` and would conflict with it.

## Acceptance criteria

- [ ] `hgetex` and `hsetex` sit between `hgetdel` and `hexists`, as in the gem.
- [ ] `pnpm exec eslint packages/redis` reports no `no-unnecessary-type-assertion` warning, and `packages/redis` still type checks.

## Notes

`gem-packages-lint-drift-redundant-casts` (RFC 0373) lists the same `distributed.ts` casts among many packages. Whichever lands second drops them.
