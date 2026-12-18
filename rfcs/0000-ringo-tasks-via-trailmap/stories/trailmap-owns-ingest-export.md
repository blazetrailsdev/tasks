---
title: "Move the hourly tasks ingest/export from ringo into a trailmap job"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cutover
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

btwhooks `webhook/tasksingest.go:94–124` runs `tasks ingest` and `tasks export`
hourly (and ingest on merge when `TASKS_INGEST_ON_MERGE=1`). That is the last reason
ringo runs the CLI. Check tasks#288 (GitHub ingestion) first; this may fold into it.

## Acceptance criteria

- [ ] trailmap runs ingest/export on the same schedule and merge trigger.
- [ ] ringo's `StartTasksSync` and `TriggerTasksIngest` are removed or call trailmap.
