---
title: "db:prepare on a fresh writebook test database seeds with stale columns"
status: in-progress
updated: 2026-12-29
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12042
claim: "2026-12-29T22:15:43Z"
assignee: "app-migration-readiness-mixed-shallow-nesting"
blocked-by: null
closed-reason: null
---

## Context

In `examples/electron-writebook`, `TRAILS_ENV=test bin/trails db:prepare` on a missing
`storage/test.sqlite3` loads the schema and then fails every seed:

```text
seeds: no cover for Alice's Adventures in Wonderland: can't write unknown attribute `key`
seeds: skipped Alice's Adventures in Wonderland: unknown attribute 'record_id' for Markdown.
```

The `key` column of `active_storage_blobs` and the `record_id` column of the Markdown table exist
in the loaded schema, so the models hold columns read before it was loaded. The same command
seeds every book in development and production. It failed the same way before trails#11987. The
cause is not yet known.

Rails runs `load_seed` last in `prepare_all`, after each `initialize_database` has loaded the
schema (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/tasks/database_tasks.rb:174-206,651`).
The port is `DatabaseTasks.prepareAll`, `packages/activerecord/lib/tasks/database-tasks.ts:668`.

## Acceptance criteria

- `TRAILS_ENV=test bin/trails db:prepare` on a missing database seeds every book `db/seeds.ts`
  fetches, with no `unknown attribute` message.
- The fix is in the framework where the cause is there, with a test that fails without it.
