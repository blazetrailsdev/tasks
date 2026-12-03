---
title: "sqlite3: a statement reads its column metadata from the driver once"
status: in-progress
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: sqlite-driver
packages: [sqlite3]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11056
claim: "2026-12-03T16:52:21Z"
assignee: "land-second-profile-fixes-from-the-bench-branch"
blocked-by: null
closed-reason: null
---

## Context

`SQLite3::Statement#get_metadata`
(`vendor/sqlite3/v2.7.3/lib/sqlite3/statement.rb:180-188`) calls `column_count`
twice and `column_name` / `column_decltype` once per column. In the gem each is
one C call (`vendor/sqlite3/v2.7.3/ext/sqlite3/statement.c:375,406,431`).

In `packages/sqlite3/lib/engine/better-sqlite3.ts:168-170` each of
`columnCount`, `columnName` and `columnDecltype` calls better-sqlite3's
`stmt.columns()`, which builds an array of five-field objects for every column.
A query with N columns builds that array 2N + 2 times.

On the 2026-12-02 profile (trails `f8fb864232`, RFC Motivation) the three
accessors are 3.75% of busy CPU by self time, `getMetadata`
(`packages/sqlite3/lib/statement.ts:315`) is 3.58% inclusive, and
`Statement#columnName` / `#columnDecltype` allocate about 7 KB per request.
`sqlite-statement-columns-read-once` fixed the same cost in the adapter on
2026-11; the driver layer brought it back.

## Acceptance criteria

- [ ] The better-sqlite3 engine statement reads `stmt.columns()` at most once
      per prepared statement and answers the three accessors from it.
- [ ] `node-sqlite.ts`, `bun-sqlite.ts`, `libsql.ts` and `expo-sqlite.ts` are
      checked for the same shape and fixed where they have it.
- [ ] `Statement#getMetadata` keeps the gem's body.
- [ ] The PR pastes a microbenchmark of `prepare` + `columns()` + `types()` on
      the feed query, before and after.

## Verification

`pnpm vitest run packages/sqlite3/test`
