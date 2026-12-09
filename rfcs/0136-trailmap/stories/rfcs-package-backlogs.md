---
title: "Package backlog RFCs: a backlogs tab, never closed, spawned by hand"
status: in-progress
updated: 2026-12-09
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trailmap#264
claim: "2026-12-09T21:47:26Z"
assignee: "rfcs-package-backlogs"
blocked-by: null
closed-reason: null
---

A `backlog` RFC status and one backlog RFC per trails package.

- `/rfcs` has a "backlogs" tab listing them; `/backlog` has a "Backlogs" filter of their unfinished stories.
- Stories under a backlog RFC never reach the ready queue; they are spawned by hand with "Spawn worker" on the story page. RFC "Spawn batch" waits on ringo (`ringo-batch-spawns-backlog-drafts`).
- A backlog RFC never auto-closes and has no lifecycle moves.
- Its page lists every open story and only the 10 most recently finished.
- New trails packages get a backlog RFC automatically (tasks `scripts/package-backlogs.mjs`, hourly workflow).
