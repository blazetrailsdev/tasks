---
title: "allow_preconnect= does not take the adapter lock"
status: draft
updated: 2026-12-28
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found while comparing `set` accessors with their Ruby writers (trails#11967).

`AbstractAdapter#allow_preconnect=` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract_adapter.rb:56`) assigns inside `@lock.synchronize`. The port (`packages/activerecord/lib/connection-adapters/abstract-adapter.ts:842`) is a `set` accessor that assigns directly, so it does not wait for a holder of the lock. `connect!` and `verify!` write `_allowPreconnect` while they hold it (`:1460`, `:1470`, `:1558`).

The trails lock is taken asynchronously, and an accessor cannot be awaited. CLAUDE.md's settled form for an async `x=` is `setX()`. The one library caller is `connection-pool.ts:761` (`connection_pool.rb:800`), already in an async method.

## Acceptance criteria

- `setAllowPreconnect(value)` assigns inside `this.lock.synchronize`, and replaces the `set` accessor.
- `connection-pool.ts:761` awaits it before `checkin`.
- A test shows the write waiting for a current holder of the lock.
