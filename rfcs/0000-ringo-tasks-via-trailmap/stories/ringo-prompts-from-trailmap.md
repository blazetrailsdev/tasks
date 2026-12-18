---
title: "ringo: build spawn prompts from trailmap's next-bundle and story body"
status: draft
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cutover
packages: []
deps: [trailmap-story-body-endpoint]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

ringo fetches bundles through the CLI (btwhooks `webhook/spawnloop.go:1137`)
and reads story prose from disk (`spawnloop.go:1836,1942`).

## Acceptance criteria

- [ ] Bundle from `GET /stories/next-bundle`; prose from the story-body route.
- [ ] Prompt output for a fixture story is byte-identical before and after.
