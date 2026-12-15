---
title: "Port AbstractMysqlAdapter v8.1 additions the bump ledger does not track"
status: in-progress
updated: 2026-12-15
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11471
claim: "2026-12-15T16:22:18Z"
assignee: "collection-proxy-insert-upsert-reset-and-unpersisted-deprecation"
blocked-by: null
closed-reason: null
---

## Context

Rails v8.1.4.1 changed `AbstractMysqlAdapter` in ways no bump-ledger row tracks (the ledger only lists drifted/removed bodies), and trails#11460 left them unported:

- `NATIVE_DATABASE_TYPES[:boolean]` is `{ name: "boolean" }` (was `{ name: "tinyint", limit: 1 }`): `vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract_mysql_adapter.rb:60`. trails: `packages/activerecord/lib/connection-adapters/abstract-mysql-adapter.ts`, `NATIVE_DATABASE_TYPES.boolean`.
- `native_database_types` moved from an instance method to `class << self` (`abstract_mysql_adapter.rb:92-94`). trails keeps the instance `nativeDatabaseTypes()`.
- New `create_or_find_by_lock` (`abstract_mysql_adapter.rb:202-210`): `"LOCK IN SHARE MODE"` on MariaDB or `database_version < "8.0.1"`, else `"FOR SHARE"`. Not present in trails; find its Rails caller (`relation.rb` `create_or_find_by`) and port both.

Index disabling (`supports_disabling_indexes?`, `enable_index`, `disable_index`) is out of scope: it belongs to `rails-8-1-4-1-activerecord-migrations-and-schema`.

## Acceptance criteria

- [ ] `NATIVE_DATABASE_TYPES.boolean` matches Rails; schema-dump / migration tests on MariaDB updated to the Rails expectations.
- [ ] `nativeDatabaseTypes` is a static on `AbstractMysqlAdapter`, with callers converged.
- [ ] `createOrFindByLock` ported at its Rails name and called where Rails calls it.
