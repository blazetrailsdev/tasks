---
title: "colon-text pluck test depends on SQLite's DQS setting and fails under Bun"
status: in-progress
updated: 2026-12-29
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: trails#12044
claim: "2026-12-29T23:15:45Z"
assignee: "ar-shard-queue-goes-static-when-rate-limit-reset-is-far"
blocked-by: null
closed-reason: null
---

## Context

`Bun Tests (non-blocking) (1)` fails on `main` (run 52555006448, job 162614056319, at 8316d7a17e). The job is `continue-on-error`, so it does not red `main`. The three failures are the three cases of one test, `packages/activerecord/test/cases/relation/colon-text.trails.test.ts:19`, "order, reorder, select and pluck quote %s as one name", added by trails#12000: `AssertionError: promise resolved "[]" instead of rejecting`.

The SQL is quoted correctly: the `toSql()` assertions before the failing line pass. The test then expects `Topic.pluck(text)` to raise for the unknown column. SQLite raises only when double-quoted string literals (DQS) are off. `bun:sqlite` has them on: `select * from t order by "nope"` returns `[]` under Bun, and raises `no such column` under `node:sqlite`'s default. `disableQuirkMode` is a no-op in `packages/sqlite3/lib/engine/bun-sqlite.ts:248`.

Rails does not promise the raise by default: `strict_strings_by_default` is `false` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/sqlite3_adapter.rb:94`, applied at `:153`), and only `strict: true` reaches `disable_quirk_mode` (`vendor/sqlite3/v2.9.4/lib/sqlite3/database.rb:169`). So this trails-only test asserts an engine's compile option.

`bun-sqlite-strict-strings-dqs` (trails#10909, done) dealt with the same limit in two other tests, before this one existed.

## Acceptance criteria

- The test proves the text is quoted as one name without depending on the engine's DQS setting (for example, by the generated SQL and by `topics` still existing with its rows), with no new skip.
- `bun --bun node_modules/vitest/vitest.mjs run packages/activerecord/test/cases/relation/colon-text.trails.test.ts` passes, and so does the same file under Node.
