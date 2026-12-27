---
title: "Run trailmap's jobs on Sidekiq instead of Solid Queue"
status: blocked
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator, 2026-12-27: hold the trailmap PR until RFC 0409's open questions on the Sidekiq name and the LGPL review are settled, because @blazetrails/sidekiq is private and trailmap's CI and image cannot install it. The work is a local commit on branch migrate-trailmap-to-sidekiq-from-solid-q-e2be. It needs sidekiq#3 and trailmap#301 merged first."
closed-reason: null
---

## Context

The `worker` process (`Procfile`, `config/environments/production.ts`) runs Solid Queue on a SQLite file. The operator asked for it to run on `@blazetrails/sidekiq`. Sidekiq's open-source gem has neither a recurring schedule nor concurrency limits, and the two syncs (`app/jobs/stats-sync-job.ts`, `app/jobs/tasks-sync-job.ts`) use both.

## Acceptance criteria

- [ ] Both apps enqueue to Sidekiq, and each runs a job the other enqueued.
- [ ] The two syncs keep their hourly schedule and run one at a time, including across a deploy that stops a worker mid-job.
- [ ] A job that fails for good is mailed once.
- [ ] No Solid Queue dependency, configuration or database entry is left.
- [ ] docs/deploy.md says how to link Redis, cut over and go back.
