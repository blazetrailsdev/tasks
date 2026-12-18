---
title: "trailmap: JSON API routes for rfc-status, rfc-priority, multi-id status-set --from"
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

ringo runs `tasks rfc-status` (btwhooks `webhook/rfcs.go:1218`), `tasks
rfc-priority`, and `tasks status-set <ids…> ready --from draft`
(`rfcs.go:1312`) through the CLI. trailmap's loopback API (`config/routes.ts`
~L201–250) has `stories/status-set` but no RFC verbs.

## Acceptance criteria

- [ ] `POST /rfcs/status` and `POST /rfcs/priority` under the loopback
      `ApiController`, same semantics, refusals and error JSON as the CLI verbs.
- [ ] `POST /stories/status-set` accepts several ids and `from`, all-or-nothing
      like the CLI.
- [ ] Tests mirror the CLI's tests for these verbs.
