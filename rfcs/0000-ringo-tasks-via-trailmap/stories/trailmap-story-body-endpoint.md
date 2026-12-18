---
title: "trailmap: serve a story's markdown body over the JSON API"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: trailmap-api-gaps
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

ringo's spawn prompts embed a story's prose by reading
`tasksDir/<FilePath>` from disk (btwhooks `webhook/spawnloop.go:1836,1942`).
`GET /stories/:id` returns the readmodel shape with no body.

## Acceptance criteria

- [ ] A loopback route returns a story's markdown body (frontmatter stripped
      or not, as the prompts expect; document which).
- [ ] 404 JSON for an unknown id; the existing `/stories/:id` shape is unchanged.
