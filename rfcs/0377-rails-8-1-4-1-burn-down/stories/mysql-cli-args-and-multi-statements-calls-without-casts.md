---
title: "Call cli_args and multi_statements_enabled? without casts"
status: in-progress
updated: 2026-12-15
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11471
claim: "2026-12-15T16:22:18Z"
assignee: "collection-proxy-insert-upsert-reset-and-unpersisted-deprecation"
blocked-by: null
closed-reason: null
---

## Context

trails#11460 left two casts where Rails calls a method unqualified:

- `packages/activerecord/lib/tasks/mysql-database-tasks.ts` `prepareCommandOptions`: `(this.dbConfig.adapterClass() as typeof AbstractMysqlAdapter & typeof AbstractAdapter).cliArgs(...)`. Rails: `db_config.adapter_class.cli_args(configuration_hash)` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/tasks/mysql_database_tasks.rb:63-65`). `DatabaseConfig#adapterClass()` (`packages/activerecord/lib/database-configurations/database-config.ts`) is typed `typeof AbstractAdapter`, which has no `cliArgs`.
- `packages/activerecord/lib/connection-adapters/abstract-mysql-adapter.ts` `beginIsolatedDbTransaction`: `(this as this & { isMultiStatementsEnabled(): boolean })`. Rails: bare `multi_statements_enabled?` (`abstract_mysql_adapter.rb:259`), defined only on `Mysql2Adapter`.

## Acceptance criteria

- [ ] Both call sites spell the Rails call with no cast, without adding extra surface (`pnpm parity:api:extra --package activerecord` unchanged), e.g. by typing `adapterClass()` from the config's adapter, or a host interface the abstract class already declares.
