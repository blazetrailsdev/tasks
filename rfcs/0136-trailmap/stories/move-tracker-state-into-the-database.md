---
title: "Move tracker-state.json into the database as pr_states"
status: blocked
updated: 2026-10-27
rfc: "0136-trailmap"
cluster: null
packages: ["activerecord"]
deps:
  - establish-the-shared-sqlite-write-protocol
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: "2026-10-27T11:42:11Z"
assignee: "move-tracker-state-into-the-database"
blocked-by: "trailmap half merged in trailmap#78; remaining work is ringo Go (btwebooks): dual write, per-row upsert, tracker-state.json backfill, debounce tests"
closed-reason: null
---

## Context

`webhook/tracker.go:22`'s `PRState` is a 28-field struct — owner, repo, pr,
branch, title, labels, `mergeConflict`, `behind`, `commentCount`,
`reviewCycles`, `openFindings`, `paneStatus`, `ciStatus`, `pane`, five separate
`*Notified` debounce booleans, `closedSeenAt`, `merged`, `mergedChecked`. Every
one is persisted by marshalling the whole map to an array in
`tracker-state.json` and rewriting the file, under a process-wide
`sync.RWMutex`.

It is a table with a primary key of `(owner, repo, pr)`, stored as a file. It
is also the state behind the dashboard's PR rows, which is why this is the
pilot: it is the largest of the thirteen, the one with real query needs, and
the one that unblocks `render-the-fleet-dashboard-root-page`.

The five `*Notified` booleans deserve attention while porting. Each is a
debounce with a different reset rule stated in its comment —
`CISuccessNotified` is once per PR lifetime and explicitly NOT reset on push,
`CIFailureNotified` and `CyclesExhaustedNotified` are per push cycle. Those
rules are load-bearing (they gate message delivery to panes) and they are
currently documented only in those comments.

## Acceptance criteria

- A `pr_states` table owned by ringo, migrated by trailmap, with the ownership
  registered per `establish-the-shared-sqlite-write-protocol`.
- Every field above is a column with its type, not a JSON blob column. A blob
  column reproduces the problem in a new place.
- The debounce reset rules are preserved exactly and each is covered by a test
  that would fail if the reset semantics changed — they are not derivable from
  the field names.
- A backfill migrates the live `tracker-state.json` and is idempotent.
- `tracker-state.json` is NOT deleted in this story; ringo writes both for one
  soak, and the file is removed by a later story once the table is trusted.
- The whole-map rewrite goes away: a PR's row updates on its own.
- ringo writes `pr_states` through `webhook/taskswrite.go` (`tasksWriteDSN` and its retry) from the first write.
  Moving the webhook acknowledgement behind the commit is
  `ringo-retries-tasks-db-writes-instead-of-dropping-events`, which follows this story.
