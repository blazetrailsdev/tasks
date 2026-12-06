---
title: "rails-twin-deploy-lags-trails"
status: in-progress
updated: 2026-12-06
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trailmap#257
claim: "2026-12-06T13:24:08Z"
assignee: "example-app-typecheck-without-skiplibcheck"
blocked-by: null
closed-reason: null
---

# trailmap-rails is not redeployed with trailmap: the twin ran a 9-day-old build

## Context

On 2026-12-03 `trailmap.web.1` was 2 hours old and `trailmap-rails.web.1` 9 days old. The twin's `StoryPagesController` predated `Ranking.dep_held_in` and `EffectiveStatus.shown`, and its `AuditsController` predated `Audit.by_passes`. `docs/deploy-rails.md` ("Deploying") says `scripts/deploy.sh` pushes the twin after every trailmap deploy and fails when its container is not replaced, so either that step is not running or its failure goes unnoticed.

Every trails-vs-Rails benchmark against production compared trails main with stale Rails: trails-audits-page-is-5x-slower-than-rails was this, since main's Rails serves `/audits` slower than trails on the same data.

## Acceptance criteria

- Find why `scripts/deploy.sh` left the twin at an old build (log of the last deploys), and fix it so a stale twin fails the deploy loudly.
- After the next trailmap deploy, both containers run the same `origin/main` sha.
- `scripts/bench-rails-vs-trails.mjs` refuses, or warns, when the two apps are not on the same sha.
