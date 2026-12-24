---
title: "redis: converge zinter/zunion/zdiff to Ruby splat keys"
status: in-progress
updated: 2026-12-24
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11802
claim: "2026-12-24T15:14:31Z"
assignee: "redis-xxh3-and-digest-consistency"
blocked-by: null
closed-reason: null
---

## Context

The client's `zinter`, `zunion` and `zdiff` in `packages/redis/lib/commands/sorted-sets.ts` (around lines 455, 482 and 499) take `(keys: unknown[], options)`. Rails takes a splat:

- `vendor/redis/v6.1.1/lib/redis/commands/sorted_sets.rb:837`: `def zinter(*args)`, which calls `_zsets_operation(:zinter, *args)`.
- `sorted_sets.rb:902`: `def zunion(*args)`.
- `sorted_sets.rb:945`: `def zdiff(*keys, with_scores: false)`.
- `sorted_sets.rb:1012`: `_zsets_operation(cmd, *keys, weights:, aggregate:, with_scores:)`, which runs `keys.flatten!(1)`.

trails#11672 already converged the `Distributed` wrappers to `*keys, **options`. They pop the trailing options when it is a Hash (`rbObjIsKindOf(keys.at(-1), Hash)`).

## Acceptance criteria

- [ ] `zinter(...args)`, `zunion(...args)` and `zdiff(...keys)` on the client accept both `zinter("a", "b", { withScores: true })` and `zinter(["a", "b"])`, as Ruby does.
- [ ] `_zsetsOperation` takes the splat of keys with its options at the end, and flattens one level.
- [ ] Update the call sites (`distributed.ts`, the tests), and keep the redis tests green.
