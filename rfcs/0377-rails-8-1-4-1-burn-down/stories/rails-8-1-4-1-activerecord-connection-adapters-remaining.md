---
title: "rails-8-1-4-1-activerecord-connection-adapters-remaining"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11533
claim: "2026-12-17T11:51:09Z"
assignee: "generated-authentication-tests-pass-in-a-generated-app"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-connection-adapters` (RFC 0377). That PR pinned
`statement_cache.rb`, `connection_adapters/abstract/query_cache.rb` and
`connection_adapters/abstract/schema_statements.rb`; the ledger rows below remain.

**Column cast_type cluster** (one change, ~93 `new Column(` call sites across adapters and tests):

- `connection_adapters/column.rb` (v8.1.4.1:20-31, 51-70, 83-119, 125-129): `Column#initialize(name, cast_type, default, ...)`,
  `fetch_cast_type(connection)`, `cast_type` in `==`/`hash`/`init_with`/`encode_with`,
  `deduplicated`'s `String === default`, `NullColumn` `super(name, nil, nil)`.
  TS: `packages/activerecord/lib/connection-adapters/column.ts`.
- `abstract/quoting.rb:145-154,213-216`: `quote_default_expression` uses `column.fetch_cast_type(self)`;
  `lookup_cast_type_from_column` removed; `lookup_cast_type` public. TS callers of
  `lookupCastTypeFromColumn`: `model-schema.ts:744`, `type-caster/connection.ts:30`,
  `abstract/schema-dumper.ts:111`, `abstract/database-statements.ts` buildFixtureSql, `sqlite3-adapter.ts:854`,
  `postgresql/quoting.ts:165,286`, `postgresql-adapter.ts:1456`, `abstract-adapter.ts:2107`.
- `abstract/schema_creation.rb:148-168`: `quote_default_expression_for_column_definition`.
- `abstract/schema_dumper.rb:86-89`: `schema_default` via `column.fetch_cast_type(@connection)`.
- Tests: `connection_adapters/schema_cache_test.rb` "yaml dump and load" / "with gzip" (changed),
  "yaml load 8 0 dump without cast type still get the right one" (added).

**database_statements.rb remainder**: `query(sql, name = nil, allow_retry: true, materialize_transactions: true)`
(:116-118; TS `query` still takes binds, 76 `query`/`queryValue(s)` call sites), `raw_execute`'s
`handle_warnings` ensure arm (:566-585, needs PG/MySQL to stop calling `handleWarnings` themselves),
`sanitize_limit` removal (:524-536, coordinate with relation-and-query's `limit!` / `build_arel`),
`build_fixture_sql` (cast-type cluster above).

**transaction.rb**: `within_new_transaction`'s `isolation ||= @connection.pool.pool_transaction_isolation_level`
(:644) needs `ConnectionPool#pool_transaction_isolation_level` from
`rails-8-1-4-1-activerecord-persistence-and-transactions`.

**abstract_adapter.rb remainder**: `initialize` (`@connected_since`, `@allow_preconnect`, `@pool_jitter`),
`lock_thread=` (ThreadMonitor / Monitor), `reconnect!`/`disconnect!`/`verify!` (`@connected_since`,
`@allow_preconnect`, `@last_activity`), `dbconsole`/`reconnect` NotImplementedError messages,
`register_class_with_limit`/`_precision`/`initialize_type_map` `.freeze`, `valid_type?` / `native_database_types`
on the class side (adapter_test "valid column" / "invalid column", changed), `type_cast`,
`quote_default_expression`, `transaction`, `insert_versions_sql`, `foreign_key_for` re-pins.

## Acceptance criteria

- [ ] Each remaining ledger row for `rails-8-1-4-1-activerecord-connection-adapters` re-verified and
      its file pinned with `pnpm tsx packages/parity/lib/api-compare/body-pins.ts --pin <file> --package activerecord`.
- [ ] `schema_cache_test.rb` and `adapter_test.rb` ledgered tests ported or recorded with a reason.
