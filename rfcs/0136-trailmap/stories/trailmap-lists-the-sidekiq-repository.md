---
title: "trailmap: list the Sidekiq repository in the hub and the spawn dialog"
status: draft
updated: 2026-12-22
rfc: "0136-trailmap"
cluster: null
packages: [activerecord]
deps: [sidekiq-repo-and-license]
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`db/seeds.ts` names the repositories that `repo#N` references point at, and `SPAWN_ORDER` in `config/fleet.ts` orders the spawn dialog. Neither knows Sidekiq. Story references already work: `sidekiq#N` is a valid `pr` value, and a story with one appears under that repository.

## Acceptance criteria

- [ ] The seeds create the Sidekiq repository, and `SPAWN_ORDER` includes it. The Rails twin matches.
- [ ] `/blazetrailsdev/sidekiq` and its tabs render before the first PR exists.
- [ ] If the operator picks a different repository name (Sidekiq RFC, open question 1), that name is used.
