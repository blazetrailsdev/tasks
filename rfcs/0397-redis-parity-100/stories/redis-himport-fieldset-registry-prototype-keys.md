---
title: "redis: himport fieldset registry must not read Object.prototype for a caller-supplied name"
status: in-progress
updated: 2026-12-22
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11711
claim: "2026-12-22T15:44:48Z"
assignee: "redis-blmovem-port"
blocked-by: null
closed-reason: null
---

## Context

`Redis` and `Redis::Distributed` keep the HIMPORT fieldset registry in a Hash keyed by the caller's fieldset name. The port keeps it in a bare `{}`, so a name that is an `Object.prototype` member reads an inherited value. Surfaced in trails#11699.

- trails: `packages/redis/lib/redis.ts:92` (`= {}`), `:174`, `:191`, `:215`, `:223`; `packages/redis/lib/distributed.ts:72`, `:100`, `:1021`, `:1032`, `:1038`.
- Ruby: `vendor/redis/v6.1.1/lib/redis.rb:90`, `:190`, `:199`, `:211`, `:219`; `vendor/redis/v6.1.1/lib/redis/distributed.rb:28`, `:54`, `:1352`, `:1365`, `:1372`.

Reproduced against a `RedisMock` whose `himport` handler replies `-ERR no such fieldset`: `himportSet("k", "never", "v")` raises `CommandError`, but `himportSet("k", "constructor", "v")` raises `TypeError: Unsupported command argument type: Class`, and `"__proto__"` raises the same for `Hash`. Recovery at `redis.ts:191` takes the inherited value for a registered schema and re-prepares with it. A fieldset prepared as `"__proto__"` is also never registered, and integer-like names are replayed by `add_node` out of insertion order.

The two `himportDiscardAll` bodies reassign the registry where Ruby calls `clear`.

## Acceptance criteria

- [ ] Both registries hold any fieldset name as Ruby's Hash does: a caller-supplied key never reads `Object.prototype`, and `add_node` replays in insertion order.
- [ ] `himportDiscardAll` clears the registry in place, as `@himport_fieldsets.clear` does.
- [ ] A `.trails.test.ts` test covers `himportSet` with an unprepared `"constructor"` and recovery of a prepared `"__proto__"`, and fails on the current code.
