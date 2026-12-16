---
title: "rails-8-1-4-1-activerecord-sqlite-column-types-on-queries"
status: in-progress
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11503
claim: "2026-12-16T16:24:49Z"
assignee: "rails-8-1-4-1-activerecord-base-tests-remaining"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-only-columns-and-base-tests` (trails#11497).

`BasicsTest > column types on queries on sqlite`
(`vendor/rails/v8.1.4.1/activerecord/test/cases/base_test.rb:1692-1700`): the SQLite
adapter's `exec_query` result carries no `column_types`; Rails 8.1 builds them from
`stmt.types` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/sqlite3/database_statements.rb:123`).
TS: `packages/activerecord/lib/connection-adapters/sqlite3/database-statements.ts`.

## Acceptance criteria

- [ ] SQLite `internal_exec_query` result carries `column_types` built from the statement's types, as `database_statements.rb:123` does.
- [ ] `column types on queries on sqlite` ported into `base.test.ts` with its Rails name.
