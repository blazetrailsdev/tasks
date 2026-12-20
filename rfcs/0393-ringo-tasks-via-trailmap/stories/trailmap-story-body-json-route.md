---
title: "trailmap: serve a story's markdown body on the loopback JSON API"
status: in-progress
updated: 2026-12-20
rfc: "0393-ringo-tasks-via-trailmap"
cluster: trailmap-api-gaps
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trailmap#284
claim: "2026-12-20T02:23:48Z"
assignee: "trailmap-checkout-lock-across-processes"
blocked-by: null
closed-reason: null
---

## Context

ringo's spawn prompts embed a story's prose by reading `TASKS_DIR/<file_path>`
(btwhooks `webhook/spawnloop.go:1836,1942`). trailmap reads the same file
through `readDocument` (`app/models/concerns/document.ts:29`), but
`GET /stories/:id` returns no body.

## Acceptance criteria

- [ ] `GET /stories/:id/body` on the loopback `ApiController` returns
      `{ markdown, error }` from `readDocument`, frontmatter removed.
- [ ] Unknown id → 404 JSON. The `/stories/:id` shape is unchanged.
- [ ] A controller test on the TestCase harness.
