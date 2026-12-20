---
title: "trailmap: run the CLI's hourly ingest/export and serve POST /tasks-sync, behind a flag"
status: in-progress
updated: 2026-12-20
rfc: "0393-ringo-tasks-via-trailmap"
cluster: trailmap-api-gaps
packages: []
deps: ["trailmap-checkout-lock-across-processes"]
deps-rfc: []
est-loc: 200
priority: null
pr: trailmap#284
claim: "2026-12-20T02:23:48Z"
assignee: "trailmap-checkout-lock-across-processes"
blocked-by: null
closed-reason: null
---

## Context

ringo runs `tasks ingest` then `tasks export` at the top of every hour, and
`ingest` after tasks merges (btwhooks `webhook/tasksingest.go:45–147`). This RFC
moves the schedule. 0136's `move-export-and-its-schedule-into-trailmap` keeps
the TypeScript port. ringo's side of the handoff is in
`ringo-loop-mutations-via-trailmap`.

## Acceptance criteria

- [ ] A job runs the CLI's `ingest` then `export` against `TASKS_DIR` at the top
      of each hour, under the checkout lock, one run at a time, and logs failures.
- [ ] `POST /tasks-sync` (loopback) answers 202 and queues an ingest. Requests
      that arrive while one is queued collapse into it.
- [ ] Both are inert unless `TRAILMAP_TASKS_SYNC=1` (default off), so enabling
      it is the handoff switch.
- [ ] trailmap's image or checkout has what the CLI needs (`tsx`,
      `node_modules`). A missing tool fails loudly at boot when the flag is on.
