---
title: "pg-adapter-execute-narrows-result-without-a-rails-override"
status: in-progress
updated: 2026-12-12
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11372
claim: "2026-12-12T00:29:11Z"
assignee: "converge-8-1-test-fixtures-and-models"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/lib/connection-adapters/postgresql-adapter.ts` declares an
`execute(sql, name?, options?): Promise<PG.Result>` member on the
`PostgreSQLAdapter` interface. Rails 8.1 has no PostgreSQL `execute` override:
it inherits `AbstractAdapter#execute`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/database_statements.rb:139`),
whose raw result is the driver's `PG::Result`. The member exists only to narrow
the return type for ~300 test call sites (`Array.from(await conn.execute(...))`).

## Acceptance criteria

- The interface member is removed.
- The abstract `execute` return type carries the adapter's raw result type
  (a generic on the adapter or a per-adapter result type), so PostgreSQL call
  sites keep their `PG.Result` typing without a member Rails lacks.
- `pnpm typecheck` is clean with no new casts at the call sites.
