---
title: "trailmap-rails /backlog takes 5 s where trails takes 180 ms"
status: in-progress
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#241
claim: "2026-12-04T02:16:18Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Context

A benchmark on 2026-11-28 (both apps on the same tasks database and hub, requests sent to each container directly, 15 sequential requests and 8 concurrent clients) found `/backlog` takes a median 5.2 s on trailmap-rails against 180 ms on trails, 29x slower. With 8 concurrent clients Rails serves 1.0 req/s, and its p95 is 44 s. Rails is otherwise level with or faster than trails on every other page measured, so this is specific to the Rails backlog page, not to Rails being slow in general.

`backlog-and-stories-json-load-every-story-record` may share a cause, but that story is about the trails side.

## Acceptance criteria

- The cause of the Rails `/backlog` time is identified: N+1 queries, rendering, or a missing index, from the Rails log or a profile.
- Rails `/backlog` is within 2x of trails' median on the same data.
