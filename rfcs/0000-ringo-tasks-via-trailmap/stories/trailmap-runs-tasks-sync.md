---
title: "trailmap: run the tasks CLI's hourly ingest/export and the on-merge ingest"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: trailmap-api-gaps
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

ringo runs `tasks ingest` and `tasks export` at the top of every hour, and runs
`ingest` after each tasks merge (`webhook/tasksingest.go:45–147`; prod has
`TASKS_INGEST_ON_MERGE=1`). This is the last reason ringo runs the CLI.
trailmap has no ingest port (see the `app/models/rfc-status.ts` header), but it
already has a writable `TASKS_DIR` checkout.

## Acceptance criteria

- [ ] A trailmap job runs the tasks CLI's `ingest` then `export` hourly against
      `TASKS_DIR`, one run at a time, and logs failures.
- [ ] `POST /tasks-sync` (loopback) queues an ingest. ringo's merge handler calls
      it instead of `TriggerTasksIngest`.
- [ ] The trailmap image or checkout has what the CLI needs (`tsx`,
      `node_modules`). If it does not, the story installs it.
