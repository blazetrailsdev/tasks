---
title: "StatsSyncJob and TasksSyncJob run on Sidekiq"
status: draft
updated: 2027-01-01
rfc: "0488-trailmap-on-sidekiq"
cluster: replace-solid-queue
packages: ["sidekiq", "activejob", "solid-queue"]
deps:
  [
    "sidekiq-jobs-get-a-schedule-and-a-lock",
    "release-push-job-runs-on-sidekiq",
    "deploy-checks-dokku-stop-timeout",
  ]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap (TypeScript only: neither job exists in the twin, `rails/DEVIATIONS.md`).

## Context

Line numbers are trailmap `7980bacc` and sidekiq `212b277`.

- `app/jobs/stats-sync-job.ts:109` and `app/jobs/tasks-sync-job.ts:25` use Solid Queue's `limitsConcurrency`. `config/recurring.yml:13-23` runs them at :17 and :00.
- `TasksSyncJob.isQueued` queries Solid Queue's tables (`app/jobs/tasks-sync-job.ts:42-50`). `POST /tasks-sync` uses it to skip a second request.
- `TasksSyncJob` sends no mail and relies on the queue to report its error to Bugsink (`:22`).
- A tasks sync takes up to 35 s and may wait 60 s more on a lock file, so the worker needs 120 s to stop. dokku's limit for trailmap was 30 s on 2027-01-01 and must be 150 first.
- A stats sync runs for about 13 minutes, so most deploys during one cut it off.

Reuse the `aroundPerform` hooks and `isQueued` from `d9ca015f`, with the new lock and the `trailmap` queue.

## Acceptance criteria

- [ ] `dokku ps:report trailmap --ps-computed-stop-timeout-seconds` answers 150 before the deploy, and `config/sidekiq.yml` sets the timeout to 120.
- [ ] The check that `deploy-checks-dokku-stop-timeout` adds to `scripts/deploy.sh` compares dokku's limit with the larger of Solid Queue's `shutdownTimeout` and the timeout in `config/sidekiq.yml`. A test covers each being the larger.
- [ ] Both jobs use Sidekiq and the lock. One deploy moves both entries from Solid Queue's schedule to Sidekiq's, and no image has an entry in both.
- [ ] A different `stats_sync` that finds the lock held is dropped, and a different `tasks_sync` runs after it. A job pushed back by a deploy is never dropped because of its own earlier execution. If a different `stats_sync` takes the lock before it does, it is dropped, because that run syncs the same data. A pushed-back `tasks_sync` is never dropped for another job: it runs, or fails with `JobLock::Stuck`.
- [ ] `isQueued` is true for a queued or scheduled sync and false for a running one.
- [ ] `JobLock::Stuck` fails the job: `StatsSyncJob` mails it once and `TasksSyncJob` reports it to Bugsink.
- [ ] A failed `TasksSyncJob` reaches Bugsink once and sends no mail. A `StatsSyncJob` that fails for good mails once.
- [ ] A sync never blocks Node for 30 seconds. The PR measures the longest block in a real run of each.
- [ ] The runbook says to deploy between :25 and :55 with no sync running, and how to go back.
- [ ] Each run logs its start, its end and its execution, so that finished and overlapping runs can be counted. `solid-queue-is-removed-from-both-apps` needs those counts.
- [ ] After the deploy, one scheduled run of each sync finishes, and one is cut off by a deploy and runs again.
