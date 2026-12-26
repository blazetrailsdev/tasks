---
title: "trailmap: list the Sidekiq repository in the hub and the spawn dialog"
status: done
updated: 2026-12-26
rfc: "0136-trailmap"
cluster: null
packages: [activerecord]
deps: [sidekiq-repo-and-license]
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#296
claim: "2026-12-26T19:45:41Z"
assignee: "trailmap-lists-the-sidekiq-repository"
blocked-by: null
closed-reason: null
---

## Context

`db/seeds.ts` names the repositories that `repo#N` references point at, and `SPAWN_ORDER` in `config/fleet.ts` orders the spawn dialog. Neither knows Sidekiq. Story references already work: `sidekiq#N` is a valid `pr` value, and a story with one appears under that repository.

## Acceptance criteria

- [ ] The seeds create the Sidekiq repository, and `SPAWN_ORDER` includes it. The Rails twin matches.
- [ ] `/blazetrailsdev/sidekiq` and its tabs render before the first PR exists.
- [ ] If the operator picks a different repository name (Sidekiq RFC, open question 1), that name is used.
