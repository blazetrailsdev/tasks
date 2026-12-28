---
title: "Port SQLite3::Pragmas#table_info with version_compare and tweak_default"
status: blocked
updated: 2026-12-14
rfc: "0352-sqlite3"
cluster: null
packages:
  - "sqlite3"
deps: []
deps-rfc: []
est-loc: 80
priority: 92
pr: null
claim: "2026-11-16T17:52:02Z"
assignee: "boot-loader-add-index-needs-if-not-exists"
blocked-by: 'operator decision: tableInfo, versionCompare and tweakDefault are ported (trails#10694), reading the version through the engine''s libversion(), which runs "select sqlite_version()" because no binding exports sqlite3_libversion. Accept that query as PERMANENT, or keep this open'
closed-reason: null
---

## Context

trails#7996 ported the Pragmas getters, the per-pragma readers and the
`&block` arm of `get_query_pragma` / `Database#execute` into
`packages/activerecord/src/sqlite/pragmas.ts` and the four bindings under
`src/sqlite/`. One part of `vendor/sqlite3/v2.9.4/lib/sqlite3/pragmas.rb` is still
missing:

- **`table_info` (`:525-556`)**, with its private helpers `version_compare`
  (`:560-571`) and `tweak_default` (`:576-585`). It needs:
  - `prepare`;
  - `Statement#columns`, which expo-sqlite's binding stubs to `[]` today;
  - `SQLite3.libversion`, which trails does not port.

(The story slug still names the block arm, which trails#7996 shipped.)

## Acceptance criteria

- [ ] `tableInfo`, `versionCompare` and `tweakDefault` are ported into `sqlite/pragmas.ts` with gem names and bodies, including the block arm.
- [ ] `SQLite3.libversion` is available to `tableInfo` without a trails-only query standing in for it.

## Re-checked 2026-12-27

Checked on trails main at dfe898c189. `tableInfo`, `versionCompare` and `tweakDefault` are ported (trails#10694), now in `packages/sqlite3/lib`. What is left is the version read: the engine's `libversion()` runs `select sqlite_version()` (`packages/sqlite3/lib/engine/better-sqlite3.ts:222`, `bun-sqlite.ts:251`, `node-sqlite.ts:255`), because no binding exports `sqlite3_libversion`. The operator decides whether that query is accepted as permanent.
