---
title: "trailmap: serve a story's markdown body on the loopback JSON API"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: trailmap-api-gaps
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

ringo's spawn prompts embed a story's prose by reading `TASKS_DIR/<file_path>`
from disk (btwhooks `webhook/spawnloop.go:1836,1942`). trailmap reads the same
file for its show pages through `readDocument`
(`app/models/concerns/document.ts:29`), but `GET /stories/:id` returns only the
readmodel shape, with no body.

## Acceptance criteria

- [ ] A loopback `ApiController` route (e.g. `GET /stories/:id/body`) returns
      `{ markdown, error }` from `readDocument`, frontmatter removed.
- [ ] Unknown id → 404 JSON. The `/stories/:id` shape is unchanged.
- [ ] Controller test on the TestCase harness.
