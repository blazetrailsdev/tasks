---
title: "redis: Schema#each without a block answers an enumerator"
status: draft
updated: 2026-12-27
rfc: "0373-redis"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Schema#each` (`packages/redis/lib/commands/modules/search/schema.ts`) requires a block: `schema.each()` on a schema with a field raises `TypeError: block is not a function`.

The gem's body is `@fields.each(&block)` (`vendor/redis/v6.1.1/lib/redis/commands/modules/search/schema.rb:34`), so with no block it answers the Enumerator of the fields array.

## Acceptance criteria

- `schema.each()` answers an enumerator over the fields, as `Array#each` without a block does.
- `schema.each(block)` yields each field and answers the fields array, as now.
- A `*.trails.test.ts` case for the no-block form fails before the change.
- `pnpm parity:api:calls` and `pnpm parity:api:arms:throws` pass without a new receipt.
