---
title: "The deploys page prints ringo's local time labelled UTC"
status: draft
updated: 2026-12-12
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, and its `rails/` twin if it draws the same time.

## Context

`app/views/deploys/index.html.tse:37` prints `run.started.slice(0, 16).replace("T", " ")` followed by "UTC". ringo sends `run.Started.Format(time.RFC3339)` (btwebooks `webhook/deploys_page.go:38`), which is the host's local time with an offset, so Eastern time is labelled UTC. `/releases` had the same defect; trailmap#271 fixed it with `utcTime` (`app/models/release.ts`).

## Acceptance criteria

- Every time on `/deploys` is converted to UTC, with a test that feeds a `-05:00` timestamp.
- The helper is shared with `/releases`, not copied.
- The `rails/` twin prints the same string wherever it draws a deploy's time.
