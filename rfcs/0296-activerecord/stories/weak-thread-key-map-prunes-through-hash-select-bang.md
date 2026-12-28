---
title: "activerecord: WeakThreadKeyMap#[]= prunes dead threads through Hash#select!"
status: closed
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: findings
packages: ["activerecord", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: checked at trails 296bd62ad9 against Rails v8.1.4.1. The story asks for a Ruby Hash pruned with select!, which was the v8.0.2 body. WeakThreadKeyMap now holds a Concurrent::Map and its []= loops over the pairs and deletes each thread that is not alive (activerecord/lib/active_record/connection_adapters/abstract/connection_pool.rb:138-155). trails already has that shape (packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts:158-175) and carries no select! receipt, so the change asked for would move it away from Rails."
---

## Context

Surfaced by the `activerecord-audit-permanent-receipts-ca-abstract` audit: the receipt below was `PERMANENT`, no CLAUDE.md section ratifies it, and it is re-tagged `CONVERGEABLE` onto this story.

`ConnectionPool::WeakThreadKeyMap#[]=` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool.rb:150-155`):

```ruby
def []=(key, value)
  @map.select! { |c, _| c&.alive? }
  @map[key] = value
end
```

`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts`'s `WeakThreadKeyMap#set` walks a copy of the keys and `delete`s the dead
ones — `select!` with no `select!` call — and carries `@missingRailsCall select!`. `@map` is a Ruby
`Hash` (`connection_pool.rb:129`); trails holds a bare `Map`.

ruby-compat's `Hash` class (`packages/ruby-compat/lib/hash.ts`) has no `select!` / `keep_if`
(`vendor/ruby/v3.3.11/hash.c:2813` `rb_hash_select_bang`). `keepIf` exists only for the plain-object arm.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- ruby-compat's `Hash` has `selectBang` (`packages/ruby-compat/lib/hash.ts:1926`), and the `@missingRailsCall select!` receipt is gone.
- `WeakThreadKeyMap` (`packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts:158-175`) still holds a bare `Map` and deletes dead keys in a loop.

## Acceptance criteria

- [ ] `WeakThreadKeyMap`'s `_map` is a `Hash`, and `set` is `this._map.selectBang((c) => c?.isAlive())` then the store.
- [ ] `pnpm parity:api:calls` green with no new row.

## Verification

```bash
pnpm parity:api:calls && pnpm vitest run packages/activerecord/test/cases/connection-pool.test.ts packages/ruby-compat/test/hash.trails.test.ts
```
