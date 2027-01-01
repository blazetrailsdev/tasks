---
title: "Run trailmap's jobs on Sidekiq instead of Solid Queue"
status: closed
updated: 2027-01-01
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
blocked-by: null
closed-reason: "Superseded by RFC 0488-trailmap-on-sidekiq, whose stories install the package privately and move the jobs in two phases. Operator agreed 2027-01-01."
---

## Context

The `worker` process (`Procfile`, `config/environments/production.ts`) runs Solid Queue on a SQLite file. The operator asked for it to run on `@blazetrails/sidekiq`. Sidekiq's open-source gem has neither a recurring schedule nor concurrency limits, and the two syncs (`app/jobs/stats-sync-job.ts`, `app/jobs/tasks-sync-job.ts`) use both.

## Acceptance criteria

- [ ] Both apps enqueue to Sidekiq, and each runs a job the other enqueued.
- [ ] The two syncs keep their hourly schedule and run one at a time, including across a deploy that stops a worker mid-job.
- [ ] A job that fails for good is mailed once.
- [ ] No Solid Queue dependency, configuration or database entry is left.
- [ ] docs/deploy.md says how to link Redis, cut over and go back.
