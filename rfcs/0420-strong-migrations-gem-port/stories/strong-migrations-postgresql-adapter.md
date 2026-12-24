---
title: "Abstract and PostgreSQL adapters"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-core
packages: ["strong-migrations"]
deps: ["strong-migrations-test-support"]
deps-rfc: []
est-loc: 480
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:26Z"
assignee: "strong-migrations-postgresql-adapter"
blocked-by: null
---

## Context

RFC § Design 7. Upstream: `lib/strong_migrations/adapters/abstract_adapter.rb` (80 lines)
and `postgresql_adapter.rb` (224). Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

`change_type_safe?` (`postgresql_adapter.rb:53-133`) is ported by the two
`change-column` stories. Here it answers `false`, so every type change is stopped until
its arm lands.

trails APIs: `PostgreSQLAdapter.datetimeType`
(`packages/activerecord/lib/connection-adapters/postgresql-adapter.ts:364`), `Gem.Version`
(`packages/ruby-compat/lib/gem/version.ts:19`).

## Acceptance criteria

- [ ] Every other method of both files is ported; methods that query are awaited.
- [ ] Tests cover each timeout setter with a number, a fraction and a string; `setTransactionTimeout` does nothing below PostgreSQL 17.
- [ ] Tests cover `writesBlocked`, `partitionedTable`, `constraints`, `indexed` and `defaultVolatile` against real tables.
- [ ] `targetVersion` accepts a string, a number and a per-database hash, and ignores the setting outside a developer environment.
