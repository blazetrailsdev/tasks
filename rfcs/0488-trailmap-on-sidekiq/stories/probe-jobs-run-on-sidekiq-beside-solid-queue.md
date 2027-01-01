---
title: "Both probe jobs run on Sidekiq in both apps, beside Solid Queue"
status: draft
updated: 2027-01-01
rfc: "0488-trailmap-on-sidekiq"
cluster: beside-solid-queue
packages: ["sidekiq", "activejob", "solid-queue"]
deps: ["trailmap-installs-the-private-sidekiq-package", "twin-bundles-the-sidekiq-gem"]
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

See the RFC, "Two backends at once", "Queue names" and "Retries and failure mail". Line numbers are trailmap `7980bacc` and sidekiq `212b277`.

- The default adapter is `solid_queue` in both apps (`config/environments/production.ts:55`, `rails/config/environments/production.rb:61`), and it stays.
- The two jobs are `app/jobs/tandem-probe-job.ts:8` and `app/jobs/failing-probe-job.ts:11`, with twins in `rails/app/jobs/`.
- `ApplicationJob` mails from `after_discard` (`app/jobs/application-job.ts:25`), then Active Job raises the error again. Without `retry: 0`, Sidekiq would run the job again up to 25 times and mail each time.
- Sidekiq waits 25 s for running jobs when it stops (`lib/sidekiq/config.ts:61`). dokku's limit is 30 s in both apps.
- `config/initializers/error-reporting.ts:40` flushes Sentry for Solid Queue's worker only.

Take these from the held commit `d9ca015f` by hand: `retry: 0`, `config/sidekiq.yml`, the Redis service in CI, `test/support/redis.ts`, the worker check in `smoke-image.sh` and the crossing fixtures. Its queue name (`default`), its separate Redis database for the twin and its changes to `app/jobs/*-sync-job.ts` are not taken.

## Acceptance criteria

- [ ] With `REDIS_URL` set, the two probes use the `sidekiq` adapter in both apps. Without it they inherit the default. Every other job stays on Solid Queue either way, and a test in each app checks both cases.
- [ ] trailmap's probes use the queue `trailmap` and the twin's use `trailmap-rails`. Each `sidekiq.yml` lists only its own queue, with concurrency 3 and timeout 25. `rails/DEVIATIONS.md` records the difference.
- [ ] A test in each app lists the classes that may be sent to the other app's queue, and fails when one does not exist in both.
- [ ] `ApplicationJob` sets `retry: 0` in both apps. A failing probe run by a real Sidekiq worker mails once and is in the dead set.
- [ ] Each app runs the queue entry the other wrote, from committed fixtures, and checks its own still matches. The Solid Queue fixtures stay.
- [ ] Both `Procfile`s have a `sidekiq` process beside `worker`, and both `app.json` files check that it stays up.
- [ ] The `sidekiq` process refuses to start in production without `REDIS_URL`. The web process starts.
- [ ] A failed job reaches Bugsink from each app's worker, including one that fails just before the worker stops.
- [ ] `smoke-image.sh` starts the worker from the image, sees it register, and sees it stop with status 0 inside 30 s.
- [ ] CI has a `redis:8.2.1` service for both suites, and fails when `REDIS_TEST_URL` is missing. Both suites clear `REDIS_URL`, and a test that needs Sidekiq sets it to a database of its own.
- [ ] `preview.sh` removes `REDIS_URL` from a preview app, and fails when a preview runs a `sidekiq` process. It still works for a PR whose `Procfile` has none.
