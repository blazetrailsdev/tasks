---
title: "connection-pool-release-alias"
status: draft
updated: 2026-12-28
rfc: "0296-activerecord"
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
closed-reason: null
---

## Context

Reported as `unported` by `ownerLacksPort` once it follows ancestors in other files (`app-migration-owner-status-follows-ancestors-in-other-files`).

`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/connection_pool.rb:1223` is `alias_method :release, :remove_connection_from_thread_cache`, a private alias on `ConnectionPool`. `packages/activerecord/lib/connection-adapters/abstract/connection-pool.ts:1374` ports the aliased method as the function `removeConnectionFromThreadCache`, and the pool has no `release`. The row was matched through `Lease#release` (`connection_pool.rb:167`), which is another method.

## Acceptance criteria

- [ ] `ConnectionPool` has `release` as the alias of `removeConnectionFromThreadCache`.
- [ ] `parity:api` no longer lists `release` in `unportedOwners` for `ActiveRecord::ConnectionAdapters::ConnectionPool`.
