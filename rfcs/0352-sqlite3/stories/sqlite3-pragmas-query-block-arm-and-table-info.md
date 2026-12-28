---
title: "SQLite3.libversion runs select sqlite_version(), because no binding exports sqlite3_libversion"
status: closed
updated: 2026-12-28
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
blocked-by: null
closed-reason: "PERMANENT: Operator ruling 2026-12-28. No SQLite binding exports sqlite3_libversion, so libversion() in packages/sqlite3/lib/engine/ runs 'select sqlite_version()' instead. tableInfo, versionCompare and tweakDefault are ported (trails#7996, trails#10694). The code carries no receipt for the query and no gate reports it."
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
