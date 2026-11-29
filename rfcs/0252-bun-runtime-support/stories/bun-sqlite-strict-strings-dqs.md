---
title: "bun-sqlite-strict-strings-dqs"
status: in-progress
updated: 2026-11-29
rfc: "0252-bun-runtime-support"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 2
pr: trails#10909
claim: "2026-11-29T17:47:30Z"
assignee: "bun-sqlite-binds-whole-float-as-real"
blocked-by: null
closed-reason: null
---

## Context

The `bun-tests` CI job (trails#10897, run 46270849566) fails two activerecord tests under `bun --bun`, where the `sqlite3` adapter resolves the `bun-sqlite` engine (`SQLite3Adapter.resolveEngine`, `packages/activerecord/lib/connection-adapters/sqlite3-adapter.ts`):

- `packages/activerecord/test/cases/relation/select.test.ts` › SelectTest › "select with not exists field": the promise resolves `#<Post post_title: "foo", id: nil>` instead of rejecting.
- `packages/activerecord/test/cases/adapters/sqlite3/sqlite3-adapter.test.ts` › SQLite3AdapterTest › "strict strings by default and true in database yml": `StandardError expected but nothing was raised`.

Both depend on SQLite's DQS setting (`strict: true` disables double-quoted string literals, Rails `sqlite3_adapter.rb` `configure_connection`). `packages/trailties/README.md` records that `bun:sqlite` "always accepts double-quoted string literals".

## Acceptance criteria

- [ ] Remove the `it.skipIf(runtime() === "bun")` on `select.test.ts` "select with not exists field" and `sqlite3-adapter.test.ts` "strict strings by default and true in database yml" (added by trails#10897), and they pass under `bun --bun`.
- [ ] Either the bun-sqlite engine honours `strict` (DQS off), or both tests carry the engine guard Rails-runtime-fact tests use, citing root CLAUDE.md § "Runtime facts Node does not expose" once the operator rules it permanent.
- [ ] The `bun-tests` activerecord shards are green.
