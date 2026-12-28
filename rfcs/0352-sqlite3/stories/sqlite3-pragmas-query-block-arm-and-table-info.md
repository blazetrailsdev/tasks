---
title: "SQLite3.libversion runs select sqlite_version(), because no binding exports sqlite3_libversion"
status: blocked
updated: 2026-12-14
rfc: "0352-sqlite3"
cluster: null
packages:
  - "sqlite3"
deps: []
deps-rfc: []
est-loc: 20
priority: 92
pr: null
claim: "2026-11-16T17:52:02Z"
assignee: "boot-loader-add-index-needs-if-not-exists"
blocked-by: 'operator decision: tableInfo, versionCompare and tweakDefault are ported (trails#10694), reading the version through the engine''s libversion(), which runs "select sqlite_version()" because no binding exports sqlite3_libversion. Accept that query as PERMANENT, or keep this open'
closed-reason: null
---

## Context

trails#7996 and trails#10694 ported `vendor/sqlite3/v2.9.4/lib/sqlite3/pragmas.rb`, `table_info`,
`version_compare` and `tweak_default` included, into `packages/sqlite3/lib/pragmas.ts`. (The slug names that
finished work.) One part is left. `table_info` reads `SQLite3.libversion`, which the gem takes from the C
function `sqlite3_libversion`. The trails engines run `select sqlite_version()` instead
(`packages/sqlite3/lib/engine/better-sqlite3.ts:222`, `bun-sqlite.ts:251`, `node-sqlite.ts:255`), because no
binding exports that function.

## Acceptance criteria

- [ ] `libversion()` answers without a trails-only query, or the operator has accepted the query as permanent
      and its receipt is `PERMANENT`.

## Re-checked 2026-12-27

Checked on trails main at dfe898c189. The next step is the operator's decision above.
