---
title: "trails /audits is 5x slower than trailmap-rails"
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

The same 2026-11-28 benchmark found `/audits` is 5x slower on trails than on trailmap-rails: a median of 18.7 ms against 3.6 ms, and 79 against 298 req/s with 8 clients. That is the largest gap in Rails' favour among the pages measured. The other light pages (`/`, `/dashboard`, `/story/:id`) are within 1.5x.

## Acceptance criteria

- What trails does extra on `/audits` is identified, by profiling one request on each app.
- Trails `/audits` is within 1.5x of Rails' median, or the story records why it cannot be.
