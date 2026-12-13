---
title: "sqlite-database-tasks.trails.test leaves trails-relative-*.sqlite3 files and live connections"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11391
claim: "2026-12-13T03:00:37Z"
assignee: "repo-checks-runs-tool-own-suites-on-package-only-prs"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/test/cases/tasks/sqlite-database-tasks.trails.test.ts`, "create guards and connects against the same relative database", creates `trails-relative-${pid}-${uuid}.sqlite3` relative to the cwd via `new SQLiteDatabaseTasks(config, root).create()`. It pushes the path into `created`, which an `afterEach` unlinks, but every shard run still leaves `trails-relative-*.sqlite3` files in the repo root. Either the unlink targets a different path from the file actually created (root-relative vs cwd-relative), or a pool stays connected to the file. Such a leftover pool may feed the shard 2 OOM burst (`ar-shard2-oom-reconnect-recursion-burst`).

## Acceptance criteria

- Running the test file leaves no `trails-relative-*.sqlite3` in the repo root.
- No pool or connection the test opened remains established after its teardown.
