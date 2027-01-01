---
title: "Every queue crossing is recorded, and a probe reports a dead worker"
status: draft
updated: 2027-01-01
rfc: "0000-trailmap-on-sidekiq"
cluster: beside-solid-queue
packages: []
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
- [ ] `/up/queues`, loopback-only in both apps, answers 503 when no live process reads the app's queue or its oldest job has waited more than five minutes. It names the reason. `smoke-prod.sh` calls it when `REDIS_URL` is set for the app.
- [ ] A script prints conditions 1 and 2 of the gate for a range of days, and lists every check that ran twice, never ran or ran in the wrong app. Tests cover each of those.
- [ ] Rows older than 60 days are deleted by the same endpoint.
- [ ] `docs/deploy.md` has the crontab line for the host.
