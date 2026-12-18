---
title: "ringo: read the task index and events from trailmap's /index and /events"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cutover
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

btwhooks `loadTaskIndex` (`webhook/tasksdb.go:115`) and `taskEventLines`
(`webhook/taskevents.go:90`) read tasks.db / index.json / events.json / git log.
trailmap serves the same `readmodel.ts` shapes at `GET /index` and
`GET /events`.

## Acceptance criteria

- [ ] `loadTaskIndex` callers (`spawnloop.go:1463`, `rfccharts.go:226`) and event
      readers (`velocity.go:308`, `rfccharts.go:286`, `rfcmarks.go:121`) use
      trailmap.
- [ ] `TASKS_SOURCE=disk` reverts to the old path for one release.
- [ ] When trailmap is unreachable, the spawn loop does not spawn and logs once per outage;
      pages show an error, not an empty backlog.
