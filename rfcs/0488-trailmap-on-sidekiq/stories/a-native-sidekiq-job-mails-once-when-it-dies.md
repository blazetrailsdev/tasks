---
title: "A job written against Sidekiq's own API runs in both apps and mails once when it dies"
status: draft
updated: 2027-01-01
rfc: "0488-trailmap-on-sidekiq"
cluster: beside-solid-queue
packages: ["sidekiq", "actionmailer"]
deps: ["probe-jobs-run-on-sidekiq-beside-solid-queue"]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, both apps.

## Context

See the RFC, "Retries and failure mail". Line numbers are trailmap `7980bacc` and sidekiq `212b277`.

A native job has no `after_discard`, so a failure would be silent. Sidekiq calls each death handler once, after the last retry (`lib/sidekiq/job-retry.ts:249`). It calls them for Active Job's jobs too, which have `wrapped` set. `ApplicationJob` has already handled those, with one exception. When the class does not exist in the app, Active Job raises before `performNow` (trails `packages/activejob/lib/execution.ts:39`, `core.ts:38-40` at alpha0.22), so `after_discard` never runs. trails raises `UnknownJobClassError`, and the twin's Rails 8.0.2 raises `NameError`.

`OpsMailer.jobFailed` takes the class, id, arguments, number of runs and the exception (`app/jobs/application-job.ts:40-60`). `retry_count` is 0 on the first failure, so the number of runs is one more.

Bugsink differs between the apps. trailmap hears of a native failure through `Trails.error`. The twin would not: sentry-rails 7.3.0 wraps only Active Job and leaves `register_error_subscriber` off (`lib/sentry/rails/configuration.rb:201`). Turning it on could report each Active Job failure twice, so the twin adds `sentry-sidekiq` 7.3.0.

`/mail-test` has a button for `FailingProbeJob` (`app/controllers/mail-tests-controller.ts:48-64`).

## Acceptance criteria

- [ ] `NativeProbeJob` exists in both apps, includes `Sidekiq::Job`, and is enqueued with `performAsync` / `perform_async`. It can be told to fail or to sleep. It goes to its own app's queue by default.
- [ ] Each app runs a native queue entry the other wrote, from committed fixtures, and checks its own still matches.
- [ ] One death handler in each app, registered for the worker only, sends the same mail as `ApplicationJob`. It skips a job with `wrapped` when that class resolves in the app, and mails it when it does not.
- [ ] With a real worker and a job allowed two retries, three runs send exactly one mail that says three runs. `FailingProbeJob` still sends exactly one.
- [ ] In each app, a real worker given an Active Job whose class does not exist sends exactly one mail that names the class, and the job is in the dead set. A failed job with `isFailureMailed` off still sends none.
- [ ] A failing native job reaches Bugsink from both apps. A failing `FailingProbeJob` is still reported exactly once from each.
- [ ] A mail that cannot be sent is logged, and the job is still in the dead set.
- [ ] `/mail-test` can enqueue a failing native job. With no Redis it answers 502 with the reason, and in a preview the button says the queue is not available.
- [ ] The class is on the list of jobs that may cross.
