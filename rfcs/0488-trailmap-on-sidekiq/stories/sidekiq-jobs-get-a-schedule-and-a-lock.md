---
title: "A schedule and a lock for jobs on Sidekiq"
status: draft
updated: 2027-01-01
rfc: "0488-trailmap-on-sidekiq"
cluster: replace-solid-queue
packages: ["sidekiq", "fugit"]
deps: ["sidekiq-phase-one-gate"]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap (TypeScript only: the twin has no recurring job, as `rails/DEVIATIONS.md` says).

## Context

Open-source Sidekiq has neither feature. See the RFC, "Phase 2: the schedule and the lock". The held commit `d9ca015f` has both.

- `lib/recurring-schedule.ts` can be reused. It needs `@blazetrails/fugit` as a direct dependency.
- `lib/job-lock.ts` is unsafe across a deploy. Its holder is the job's id and re-entry succeeds, so a job pushed back at the timeout can run beside its old run. The old run's release then frees the new run's lock. Node cannot interrupt the old run (sidekiq's README, "A forced shutdown cannot interrupt every promise").
- `StatsSyncJob` reads `executions` to decide whether a retry is left (`app/jobs/stats-sync-job.ts:148`), so waiting for the lock must not enqueue the job again.

Nothing from Sidekiq Pro or Enterprise may be read or cited: no source, and no code from its documentation.

## Acceptance criteria

- [ ] The schedule enqueues each entry once when two workers run at once, skips a run that fell due with no worker, and stops when its worker is told to stop.
- [ ] The lock's value is the job's id and a token for one execution. Only that execution can renew or release it.
- [ ] It lasts two minutes and is renewed every 30 seconds while the job runs.
- [ ] A caller learns whether the lock is held by another job or by an earlier execution of the same job. For the second it waits in place, asking every second.
- [ ] A test with two real worker processes stops one past its timeout while its job ignores the stop. The job runs again in the other worker, the two runs never hold the lock together, and the first run's end does not free the second's lock.
- [ ] Each end of that wait has a test: the lock becomes free and the waiter runs; a different job takes it first and the caller is told so; five minutes pass with the earlier execution still renewing, and `JobLock::Stuck` is raised. The last test shortens the limit.
- [ ] A worker killed with SIGKILL frees the lock within two minutes.
- [ ] `config/recurring.yml` is still read by Solid Queue only. No job uses either part yet.
