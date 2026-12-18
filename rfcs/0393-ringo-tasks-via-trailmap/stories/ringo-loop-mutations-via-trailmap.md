---
title: "ringo: send release, done, record-spawn and new through trailmap, and hand off the sync"
status: blocked
updated: 2026-12-18
rfc: "0393-ringo-tasks-via-trailmap"
cluster: ringo-cutover
packages: []
deps: ["trailmap-serves-tasks-new-via-cli", "trailmap-runs-tasks-sync"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator-worked: lands in deanmarano/btwebooks, which has no GitHub remote and lands by commit to main plus dokku deploy. Unblock only to work it in an operator session."
closed-reason: null
---

## Context

The remaining CLI mutations in btwhooks `webhook/`: `release`
(`claimsweep.go:268`), `done --pr` (`mergesweep.go:163`), `record-spawn`
(`tasksingest.go:149,173`, gated on `tasksIngestEnabled()`), `new`
(`ci_fixer.go:321`, `statsfixer.go:148`), the merge-time `TriggerTasksIngest`,
the hourly `StartTasksSync`, and `ingestTasksNow` in `SpawnStoryByID`
(`spawnloop.go:3150`). `trailmapPost` (`trailmap.go:40`) currently flattens a
refusal into an error string.

## Acceptance criteria

- [ ] `trailmapPost` returns a typed error carrying the response's `exit_code`
      and `error`, and the callers branch on `exit_code`.
- [ ] `release`, `done` and `record-spawn` POST to `/stories/*`. `record-spawn`
      is no longer gated on `TASKS_INGEST_ON_MERGE`.
- [ ] `new` POSTs `/stories` with a 120s timeout and is never queued. The
      CI-fixer treats "already exists" as success (keeps `FixerStoryID` and
      spawns), as the stats-fixer does.
- [ ] The CI-fixer retries a failed filing: while main stays red and
      `FixerStoryID` is empty, a later red re-raises `create` instead of only
      appending checks or escalating to `pause`. A test fails one `POST /stories`
      and shows the next red files the story.
- [ ] `done`/`release` that fail on transport are queued in memory with
      backoff.
- [ ] Merges call `POST /tasks-sync`. `StartTasksSync` is disabled, and
      `ingestTasksNow` is removed from `SpawnStoryByID` (the CLI's `new`
      already ingests). A test spawns by id right after a `POST /stories`.
- [ ] Deployed in the same window that sets `TRAILMAP_TASKS_SYNC=1` on trailmap.
