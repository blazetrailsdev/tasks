---
title: "redis: with, pipelined and Subscription raise LocalJumpError without a block"
status: in-progress
updated: 2026-12-24
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11821
claim: "2026-12-24T20:44:33Z"
assignee: "redis-commands-reject-unknown-keywords"
blocked-by: null
closed-reason: null
---

## Context

A Ruby method that reaches `yield` with no block raises `LocalJumpError: no block given (yield)`. trails#11785 converged `multi` on `Redis` (`packages/redis/lib/commands/transactions.ts:23`) and on `PipelinedConnection` (`packages/redis/lib/pipeline.ts:57`). The neighbouring methods still call an undefined block, which raises a JS `TypeError`:

| Ruby (`vendor/redis/v6.1.1/lib/`)                           | trails (`packages/redis/lib/`) |
| ----------------------------------------------------------- | ------------------------------ |
| `Redis#with` (`redis.rb:120-122`)                           | `redis.ts:116`                 |
| `Redis#pipelined` (`redis.rb:128-134`)                      | `redis.ts:121`                 |
| `PipelinedConnection#pipelined` (`redis/pipeline.rb:18-20`) | `pipeline.ts:46`               |
| `Subscription#initialize` (`redis/subscribe.rb:186`)        | `subscribe.ts:117`             |

`Redis#pipelined` fails earlier than Ruby does: with no argument it destructures `undefined` before it reaches the client. In Ruby the `yield` is inside the block given to `client.pipelined`, so that is the raise site.

Converged shape: the block parameter is optional, and the method raises `LocalJumpError("no block given (yield)")` from `@blazetrails/ruby-compat/local-jump-error` where Ruby yields.

## Acceptance criteria

- [ ] Each method in the table raises `LocalJumpError` with Ruby's message when called without a block, at Ruby's raise site.
- [ ] Tests in `packages/redis/test/redis/commands.trails.test.ts`, next to the `multi` one, cover each and fail without the change.
- [ ] No parity baseline is widened.
