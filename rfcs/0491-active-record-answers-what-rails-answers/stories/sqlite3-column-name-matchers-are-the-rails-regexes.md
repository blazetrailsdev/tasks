---
title: "Make the SQLite column-name matchers accept exactly what the Rails regexes accept"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: schema-and-migrations
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/lib/connection-adapters/sqlite3/quoting.ts:89` and `:93` (`columnNameMatcher`, `columnNameWithOrderMatcher`) return a hand-written `ColumnMatcher extends RegExp` parser (`:109-263`: `skipBalancedParens`, `skipQuotedIdentifier`, `matchColumnExpr`, `matchColumnList`, `DANGEROUS_KEYWORDS`). Rails has two regex literals there: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/sqlite3/quoting.rb:13` (`column_name_matcher`) and `:28` (`column_name_with_order_matcher`).

The parser is looser than Rails: it accepts any balanced function arguments, so `REPLACE(title, 'misc', 'zomg')` matches. Rails allows one or no argument. `SQLite3Adapter.columnNameMatcher` and `columnNameWithOrderMatcher` (`packages/activerecord/lib/connection-adapters/sqlite3-adapter.ts`) therefore do not delegate to it, as the PostgreSQL and MySQL adapters do to theirs; they return `_columnNameMatcher` / `_columnNameWithOrderMatcher`, module constants in that file. Delegating them today makes 10 tests in `unsafe-raw-sql.test.ts` and `sanitize.test.ts` fail (`order: disallows dangerous query method`, `pluck: disallows invalid column name`).

`packages/activerecord/test/cases/connection-adapters/sqlite3/quoting.trails.test.ts:92-105` asserts the looser behavior (`COALESCE(a, b)`, `COUNT(DISTINCT name)`, three-deep nesting).

The adapter's two constants are not the Rails patterns either. They are the allowlists for raw SQL in `order` and `pluck`, so each extra form skips a check Rails applies. Compared with `quoting.rb:13` and `:28`, they

- accept `*` as a function argument, where Rails allows nothing or `\g<2>`;
- accept quoted names holding any character (`"(?:[^"]|"")*"`), where Rails allows `"\w+"`;
- accept `NULLS FIRST` / `NULLS LAST` in the order matcher, where Rails allows only `COLLATE` and `ASC` / `DESC`;
- stop at two nested function calls, where Rails' `\g<2>` recurses to any depth. JS regexes have no subexpression call.

## Acceptance criteria

- `columnNameMatcher` and `columnNameWithOrderMatcher` in `sqlite3/quoting.ts` accept and reject the same strings as `quoting.rb:13` and `:28`: no `*` argument, quoted names limited to `"\w+"`, no `NULLS FIRST` / `NULLS LAST`, and function calls nested to any depth. Moving the adapter's constants over unchanged does not meet this.
- A test covers each of those four differences.
- The `_columnNameMatcher` and `_columnNameWithOrderMatcher` constants in `sqlite3-adapter.ts`, and their `CONVERGEABLE` tags, are gone.
- `SQLite3Adapter`'s two statics delegate to `sqlite3/quoting.ts`, as `postgresql-adapter.ts` does.
- `ColumnMatcher` and its helper functions are deleted, `DANGEROUS_KEYWORDS` included.
- The assertions in `quoting.trails.test.ts` that contradict the Rails regex are changed to what Rails answers.
- `unsafe-raw-sql.test.ts` and `sanitize.test.ts` pass on SQLite.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

`class ColumnMatcher extends RegExp` is still at `sqlite3/quoting.ts:177`, beside the adapter's own two constants.
