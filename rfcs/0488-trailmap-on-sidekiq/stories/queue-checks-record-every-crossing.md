---
title: "Every queue crossing is recorded, and a probe reports a dead worker"
status: draft
updated: 2027-01-01
rfc: "0488-trailmap-on-sidekiq"
cluster: beside-solid-queue
packages: ["sidekiq", "activejob", "activerecord", "actionpack"]
deps: ["a-native-sidekiq-job-mails-once-when-it-dies"]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, both apps.

## Context

See the RFC, "Proving it: queue checks" and "The gate between the phases". The gate needs numbers over 14 days, and `TandemProbeJob` keeps its results only in memory (`app/jobs/tandem-probe-job.ts:9`). Line numbers are trailmap `7980bacc` and sidekiq `212b277`.

Both apps use the `trailmap-hub` database (`docs/deploy-rails.md:15`), so one table can hold the results of both. Loopback-only endpoints extend `ApiController`, as `/up/ready` does (`app/controllers/probes-controller.ts`). `scripts/smoke-prod.sh` runs its checks in tiers.

## Acceptance criteria

- [ ] A hub table records each check: who enqueued it, Active Job or native, for which queue, when, which app ran it, when it first ran, and how many times. The row is written before the job is enqueued. An enqueue that fails is recorded on the row.
- [ ] A loopback-only `POST` in each app enqueues four checks: both paths, to both queues. `TandemProbeJob` and `NativeProbeJob` record the run. A check run twice counts two runs.
- [ ] `/up/queues`, loopback-only in both apps, answers 503 when no live process reads the app's queue or its oldest job has waited more than five minutes. It names the reason. With no `REDIS_URL` it answers 200 and says that Sidekiq is off. `smoke-prod.sh` calls it in both apps. Today that script reads one origin, trailmap's (`scripts/smoke-prod.sh:34`), and the twin listens on `127.0.0.1:8081`.
- [ ] A script prints conditions 1 and 2 of the gate for a range of days, and lists every check that ran twice, never ran or ran in the wrong app. Tests cover each of those.
- [ ] Rows older than 60 days are deleted by the same endpoint.
- [ ] `docs/deploy.md` has the crontab line for the host.
