---
title: "ringo: delete its Go read-model code, CLI runner and their env vars (tasks.db stays)"
status: blocked
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cleanup
packages: []
deps:
  [
    "ringo-reads-via-trailmap",
    "ringo-loop-mutations-via-trailmap",
    "ringo-delete-ui-task-mutations",
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator-worked: lands in deanmarano/btwebooks, which has no GitHub remote and lands by commit to main plus dokku deploy. Unblock only to work it in an operator session."
closed-reason: null
---

## Context

Once every story/RFC read and write goes through trailmap, ringo's read model
and CLI runner are dead. `taskswrite.go` is **not** dead: 0136's
`ringo-retries-tasks-db-writes-instead-of-dropping-events` and
`move-tracker-state-into-the-database` build ringo-owned tables on it. It stays,
along with `TASKS_DB`, the DB mount and whatever `tasksdb.go` helpers it needs
(`tasksDBPath`, `openTasksDB`). trailmap's `scripts/vendor-ringo.sh` vendors
ringo's handle-opening files into `vendor/ringo/db/` for its write-protocol
test.

## Acceptance criteria

- [ ] `tasks.db` is untouched: this deletes Go code in ringo, not the database,
      its mount or `TASKS_DB`.
- [ ] Delete `loadTaskIndex*`, `loadTaskEventsFromDB`, `taskevents.go`,
      `tasksCLICommand`, `runTasksCLI*`, `runTasksVerb`, `StartTasksSync`, and
      the `TASKS_SOURCE=disk` fallback. If what remains of `tasksdb.go` is only
      the DSN and path helpers, keep that file under its current name so
      `vendor-ringo.sh` still finds it, or file the rename in
      `trailmap-revendor-ringo-after-read-model-deletion`.
- [ ] `grep -nE 'loadTaskIndex|taskEventLines|loadTaskEventsFromDB|runTasksCLI|tasksCLICommand|TASKS_EVENTS_SOURCE|TASKS_INGEST_ON_MERGE' webhook/*.go`
      has 0 non-test hits.
- [ ] `TASKS_EVENTS_SOURCE` and `TASKS_INGEST_ON_MERGE` are unset on the
      btwhooks dokku app, and the README env table is updated.
