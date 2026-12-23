---
title: "Turn on trailmap's stats sync for the Sidekiq repository"
status: blocked
updated: 2026-12-23
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: [sidekiq]
deps:
  [
    sidekiq-ci-workflow,
    trailmap-stats-sync-reads-several-repositories,
    trailmap-package-pages-read-their-own-repository,
  ]
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator-worked: a dokku config:set on trailmap, checked by hand. Not loop work."
closed-reason: null
---

## Context

`trailmap-stats-sync-reads-several-repositories` makes the list of synced repositories a setting that defaults to trails alone. This step adds Sidekiq to it. It is separate from `ringo-routes-sidekiq-stories` so that the port does not wait for trailmap's stats work.

## Acceptance criteria

- [ ] The deployed trailmap's list of synced repositories holds trails **and** Sidekiq.
- [ ] After a sync, `/packages/sidekiq` shows the numbers from the Sidekiq repository's latest `main` run.
- [ ] The number of trails rows in each stats table is the same before and after Sidekiq's first sync, apart from trails' own new commits.
