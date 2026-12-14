---
title: "redis: put hgetex and hsetex in gem order and drop Distributed's redundant casts"
status: draft
updated: 2026-12-14
rfc: "0373-redis"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Two leftovers in `packages/redis/lib` that trails#11433 left alone to keep its diff small:

- `commands/hashes.ts` defines `hgetex` and `hsetex` after `hscanEach`. The gem has both between `hgetdel` and `hexists` (`vendor/redis/v6.1.1/lib/redis/commands/hashes.rb:173`, `:199`, `:240`, `:267`).
- `distributed.ts` casts about 100 one-line delegations with `as ReturnType<Redis["x"]>`, which `@typescript-eslint/no-unnecessary-type-assertion` reports as redundant. The delegations added in trails#11433 have no cast.

## Acceptance criteria

- `hgetex` and `hsetex` sit between `hgetdel` and `hexists`, as in the gem.
- `pnpm exec eslint packages/redis` reports no `no-unnecessary-type-assertion` warning, and `packages/redis` still type checks.
