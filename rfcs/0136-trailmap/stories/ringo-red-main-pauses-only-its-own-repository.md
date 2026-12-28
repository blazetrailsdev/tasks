---
title: "ringo: a red main pauses only its own repository's stories"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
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

ringo's CI fixer holds one paused flag for the spawn loop (`webhook/ci_fixer.go:129`). Since `CI_FIXER_REPOS` names both trails and Sidekiq, a red `main` in the Sidekiq repository stops trails work from being spawned as well, and the reverse. No fixer has run for Sidekiq yet, so this is from reading the code. This is ringo work: it belongs in the btwebooks checkout, not in trailmap or the Sidekiq repository.

## Acceptance criteria

- [ ] A red `main` pauses spawning only for stories routed to that repository.
- [ ] The other repository's stories still spawn, shown by a test with one red and one green repository.
- [ ] The pause shown on ringo's page names the repository.
