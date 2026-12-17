---
title: "activerecord-load-schema-skips-connection-on-cache-hit"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11525
claim: "2026-12-17T04:31:38Z"
assignee: "activerecord-async-load-schema-cache-hit-test"
blocked-by: null
closed-reason: null
---

## Context

`Base.loadSchema` (`packages/activerecord/lib/base.ts`) runs `loadSchemaFromAdapter`
(`packages/activerecord/lib/model-schema.ts:548-584`), which always leases a connection
(`pool.withConnection`, then `verifyBang` when the type map is unset) before it reads the
schema cache. On PostgreSQL that runs about 10 configure queries (`SET client_min_messages`,
the `pg_type` type-map load, `SHOW search_path`, ...) even when the cache already holds the table.

Rails' `load_schema` / `load_schema!` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/model_schema.rb`)
reads columns through the schema cache and connects only on a miss. So
`test_schema_loading_doesnt_query_when_schema_cache_is_loaded`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/schema_loading_test.rb:45-71`) asserts
`assert_no_queries(include_schema: true)` around `load_schema`. Ported in trails#11515, it
passes on SQLite and fails on PostgreSQL ("10 instead of 0 queries").

Constraint: skipping `verifyBang` on a cache hit must not leave a PG adapter without its OID type map.

## Acceptance criteria

- [ ] `loadSchema` with the table in a loaded schema cache leases no connection and runs no query, on every adapter.
- [ ] `schema loading doesnt query when schema cache is loaded` (`schema-loading.test.ts`) and `load_schema with a loaded schema cache reads the cached columns` (`schema-loading.trails.test.ts`) are un-skipped and pass on SQLite, PostgreSQL and MariaDB.
