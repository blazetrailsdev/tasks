---
title: "ringo: delete tasks.db/CLI code and the DB mount"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cleanup
packages: []
deps:
  [
    ringo-reads-index-and-events-from-trailmap,
    ringo-mutations-via-trailmap,
    ringo-prompts-from-trailmap,
    trailmap-owns-ingest-export,
  ]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Once every path goes through trailmap, ringo's direct tasks access is dead code.
`taskswrite.go`'s `tasksWriter` already has no callers.

## Acceptance criteria

- [ ] Delete `tasksdb.go`, `taskswrite.go`, `taskevents.go`, `tasksCLICommand`,
      `runTasksCLI*`, `TASKS_EVENTS_SOURCE`, `TASKS_DB`, the `TASKS_SOURCE=disk` flag.
- [ ] `grep -nE 'tasksDBPath|loadTaskIndex|runTasksCLI|TASKS_EVENTS_SOURCE' webhook/*.go`
      has 0 non-test hits.
- [ ] Drop the tasks DB bind-mount from the btwhooks dokku app; README updated.
