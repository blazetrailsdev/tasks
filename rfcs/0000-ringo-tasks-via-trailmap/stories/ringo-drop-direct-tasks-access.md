---
title: "ringo: delete its tasks.db and CLI code, env vars and DB mount"
status: draft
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
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Once every reader and writer goes through trailmap, ringo's direct tasks access
is dead code. `taskswrite.go`'s `tasksWriter` already has no callers.

Operator-worked in `deanmarano/btwebooks`.

## Acceptance criteria

- [ ] Delete `tasksdb.go`, `taskswrite.go`, `taskevents.go`,
      `tasksCLICommand`, `runTasksCLI*`, `StartTasksSync`, and the
      `TASKS_SOURCE=disk` fallback.
- [ ] `grep -nE 'tasksDBPath|loadTaskIndex|runTasksCLI|tasksCLICommand|TASKS_EVENTS_SOURCE' webhook/*.go`
      has 0 non-test hits.
- [ ] `TASKS_EVENTS_SOURCE`, `TASKS_DB` and `TASKS_INGEST_ON_MERGE` are unset on
      the btwhooks dokku app, and the README env table is updated.
