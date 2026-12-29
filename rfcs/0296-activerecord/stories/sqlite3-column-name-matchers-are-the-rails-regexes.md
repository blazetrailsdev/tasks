---
title: "sqlite3-column-name-matchers-are-the-rails-regexes"
status: draft
updated: 2026-12-29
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

`packages/activerecord/lib/connection-adapters/sqlite3/quoting.ts:89` and `:93` (`columnNameMatcher`, `columnNameWithOrderMatcher`) return a hand-written `ColumnMatcher extends RegExp` parser (`:109-263`: `skipBalancedParens`, `skipQuotedIdentifier`, `matchColumnExpr`, `matchColumnList`, `DANGEROUS_KEYWORDS`). Rails has two regex literals there: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/sqlite3/quoting.rb:13` (`column_name_matcher`) and `:28` (`column_name_with_order_matcher`).

The parser is looser than Rails: it accepts any balanced function arguments, so `REPLACE(title, 'misc', 'zomg')` matches. Rails allows one or no argument. `SQLite3Adapter.columnNameMatcher` and `columnNameWithOrderMatcher` (`packages/activerecord/lib/connection-adapters/sqlite3-adapter.ts`) therefore do not delegate to it, as the PostgreSQL and MySQL adapters do to theirs; they return their own module-level regexes. Delegating them today makes 10 tests in `unsafe-raw-sql.test.ts` and `sanitize.test.ts` fail (`order: disallows dangerous query method`, `pluck: disallows invalid column name`).

`packages/activerecord/test/cases/connection-adapters/sqlite3/quoting.trails.test.ts:92-105` asserts the looser behavior (`COALESCE(a, b)`, `COUNT(DISTINCT name)`, three-deep nesting).

## Acceptance criteria

- `sqlite3/quoting.ts` holds the two regexes as constants, moved from `sqlite3-adapter.ts`, and `columnNameMatcher` / `columnNameWithOrderMatcher` return them.
- `SQLite3Adapter`'s two statics delegate to `sqlite3/quoting.ts`, as `postgresql-adapter.ts` does.
- `ColumnMatcher` and its helper functions are deleted.
- The assertions in `quoting.trails.test.ts` that contradict the Rails regex are changed to what Rails answers.
- `unsafe-raw-sql.test.ts` and `sanitize.test.ts` pass on SQLite.
