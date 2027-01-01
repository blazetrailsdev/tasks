---
rfc: "0488-trailmap-on-sidekiq"
title: "trailmap runs its jobs on Sidekiq"
status: draft
created: 2027-01-01
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - actionmailer
  - actionpack
  - activejob
  - activerecord
  - connection-pool
  - devise
  - fugit
  - i18n
  - rack
  - redis-client
  - sidekiq
  - solid-queue
clusters:
  - install
  - beside-solid-queue
  - gate
  - replace-solid-queue
related-rfcs:
  - "0136-trailmap"
  - "0143-production-smoke"
  - "0351-solid-queue"
  - "0409-sidekiq-gem-port"
  - "0444-sidekiq"
  - "0479-running-an-app-in-production"
---

# RFC 0488 — trailmap runs its jobs on Sidekiq

## Summary

trailmap and its Rails twin (`rails/`) get a second job queue, Sidekiq, next to Solid Queue. Both apps share one Redis, so each can run jobs the other enqueued, and each mounts Sidekiq's Web UI. Three small jobs go first. After two weeks of measured running, a gate the operator can check decides whether the remaining jobs move and Solid Queue is removed.

It is the first application to use `@blazetrails/trailcrew`, the TypeScript port of Sidekiq in the private `blazetrailsdev/sidekiq` repository. The package is installed privately and does not wait for npm.

## Motivation

- **The port has no production user.** Its tests share a Redis with Ruby Sidekiq 8.1.8, but no deployed application runs it.
- **trailmap can prove compatibility.** It exists twice, in trails and in Rails, over the same data. One Redis and two workers show the port and the gem reading each other's jobs in production.
- **The earlier attempt tried to do everything at once.** Commit `d9ca015f` (2026-12-27, branch `migrate-trailmap-to-sidekiq-from-solid-q-e2be`) replaces Solid Queue in one step. It was held because CI and the image cannot install a private package. It now conflicts with trailmap `main` in 10 files.

## Decided by the operator (2027-01-01)

1. **Beside Solid Queue first, then replace it.** In phase 1 Solid Queue stays the default adapter and keeps both hourly syncs. Phase 2 moves the rest and removes it.
2. **Private install.** CI and the image install the package with a token. Publishing (`sidekiq-publish-to-npm`, RFC 0444) does not block this RFC. The port is renamed `@blazetrails/trailcrew` before trailmap installs it. The process, the adapter and the Ruby gem are still called `sidekiq`.
3. **First jobs:** `TandemProbeJob`, `FailingProbeJob`, and a new job written against Sidekiq's own API.
4. **One shared Redis, and a Web UI in each app** behind the existing Authelia sign-in.

Nothing found while writing this RFC makes one of these unworkable.

## Facts checked for this RFC

Read at trailmap `7980bacc`, sidekiq `212b277` and the host, on 2027-01-01.

| Fact                                                                                                                                                                                                                        | How it was checked                                        |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| trailmap's repository is public and has no licence. Sidekiq's is private, and the package is `LGPL-3.0-only`.                                                                                                               | `gh repo view`                                            |
| The image `ghcr.io/blazetrailsdev/trailmap` refuses an anonymous pull.                                                                                                                                                      | Anonymous token 401, tag list 403                         |
| `pnpm pack` in a clean clone of sidekiq makes a 396 KB tarball with the licence texts and NOTICE.                                                                                                                           | Ran                                                       |
| That tarball installs with pnpm 10 beside `@blazetrails/*` 0.1.0-alpha0.22, loads on Node 26, and one job class can use `sidekiq` while its base uses another adapter.                                                      | Ran                                                       |
| pnpm refuses a `file:` tarball whose bytes changed (`ERR_PNPM_TARBALL_INTEGRITY`), and fails when it is missing. Listed under `optionalDependencies`, both cases exit 0.                                                    | Ran, pnpm 10.27                                           |
| The sidekiq package needs `@blazetrails/*` `>=0.1.0-alpha0.22 <0.2.0`. trailmap pins alpha0.19.                                                                                                                             | sidekiq `package.json:66`                                 |
| Sidekiq 8.1.8 needs Ruby 3.2, Rack 3.2 and connection_pool 3.0. The twin has Ruby 3.3.11, Rack 3.1.14 and Rails 8.0.2. With Rack 3.2.8 the bundle resolves on Rails 8.0.2, and only `redis-client` and `sidekiq` are added. | `bundle lock` on a copy; the twin was not booted          |
| dokku's Dockerfile builder passes `--secret` to `docker build`.                                                                                                                                                             | `builder-dockerfile/builder-build:213-221`, dokku 0.38.34 |
| **`stop-timeout-seconds` for trailmap is 30 on the host, not the 150 that `docs/deploy.md` asks for.** Solid Queue waits up to 120 s, so dokku can kill a worker mid-job today.                                             | `dokku ps:report trailmap`                                |
| The twin's `worker` is at scale 0, so no Rails worker runs in production today.                                                                                                                                             | `dokku ps:scale trailmap-rails`                           |

The stop timeout is an existing fault. `deploy-checks-dokku-stop-timeout` (RFC 0136) tracks it.

## Design

### Installing the private package

**Recommended: a tarball on a private GitHub release.**

- A workflow in the sidekiq repository runs `pnpm pack` for a version tag and attaches the tarball to a release (`sidekiq-releases-an-installable-tarball`, RFC 0444). The package is already built, so trailmap never builds it. `"private": true` stays, which still blocks an accidental npm publish.
- trailmap's `package.json` names it as `file:vendor/npm/blazetrails-trailcrew-<version>.tgz`. The directory is gitignored, because trailmap is public.
- `scripts/fetch-sidekiq.sh` downloads the file before `pnpm install`. It reads the version from `package.json` and does nothing when the file is already there. The lockfile's hash rejects wrong bytes.

|                           | Release tarball                         | Git dependency                                                                                                   | GitHub Packages                                                                                           |
| ------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Build on install          | No                                      | Yes. `dist/` is not committed, so each install needs sidekiq's dev tools. Its `prepare` is `husky`, not a build. | No                                                                                                        |
| Changes to the package    | None                                    | A `prepare` build                                                                                                | A new name. The registry requires the scope to be the owner, and `@blazetrails` is not `@blazetrailsdev`. |
| Effect on other packages  | None                                    | None                                                                                                             | Mapping the `@blazetrails` scope to it would send every `@blazetrails/*` install there instead of npm     |
| Token                     | Fine-grained, one repository, read-only | The same                                                                                                         | Classic only, outside Actions                                                                             |
| Lockfile check            | SHA-512 of the file                     | Commit                                                                                                           | SHA-512                                                                                                   |
| Extra step before install | Yes                                     | No                                                                                                               | No                                                                                                        |

The cost is that extra step, in every place that installs:

| Where                           | How it gets the file                                                                                                                                                                                  |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CI                              | One composite action fetches and installs, used by the eight `pnpm install` steps for trailmap itself. `smoke-boot.sh` fetches too. The token is the Actions secret `SIDEKIQ_READ_TOKEN`.             |
| Image, in CI and on dokku       | `RUN --mount=type=secret` in the `build` stage (`Dockerfile:20-21`). The token is never a build argument, an `ENV` or a file under `/app`, because the last stage copies all of `/app`.               |
| dokku build                     | `docker-options:add trailmap build "--secret id=sidekiq_token,src=<file>"`, where the file is on the host and readable only by dokku. The default deploy pulls the image CI built and needs no token. |
| Preview apps                    | `preview.sh` adds the same option, but only when the PR's branch is in trailmap itself.                                                                                                               |
| Checkouts and agents' worktrees | `start-worktree.sh` and `bin/setup` run the script before `pnpm install`, and the README's manual steps name it. It uses `gh`'s own login when the variable is unset.                                 |
| Twin                            | Nothing. The gem comes from RubyGems.                                                                                                                                                                 |

**Token.** A fine-grained token that can read the contents of `blazetrailsdev/sidekiq` and nothing else. It expires, so `docs/deploy.md` gives its expiry date and the two places it is kept: the Actions secret and the host file.

**Forks.** trailmap is public, and GitHub gives a fork's pull request no secrets. Its CI fails at the fetch step with a message that says why. A fork's preview must not get the token either, because the fork controls the Dockerfile that could read it. trailmap has no forks today.

**Version bumps.** Sidekiq's peer range allows newer trails releases, so trailmap can bump trails without a new sidekiq release. A sidekiq bump changes one version in `package.json` and the lockfile, in a PR of its own.

**Licence facts, without a conclusion.** The image contains the port's built code and its licence texts. Only accounts with access to the private package can pull it. trailmap's public repository would show the package's name, version and hash, and no Sidekiq code. Whether that is acceptable, and what would change if the image became public, is for the operator.

### Which version comes first

1. trailmap moves to alpha0.22 or later in its own PR: `bump-trailmap-to-the-release-with-trails-12023` (RFC 0136). This PR raises that story's target from the first release with trails#12023, which is alpha0.21, because sidekiq needs alpha0.22. The bump also turns the `it.fails` at `test/requests/sign-in.test.ts:136` into `it`.
2. The package is installed, with no job using it.
3. The twin gets Rack 3.2.8, which is the version trails ports, and the sidekiq gem. Moving it to Rails 8.1 (`rails-twin-moves-to-rails-8-1`) is not needed first.

### Two backends at once

**Choosing the adapter.** The application default stays `solid_queue`. Each probe class sets its own adapter to `sidekiq` when `REDIS_URL` is set, and otherwise inherits the default. So:

- the code can merge and deploy before Redis exists, and nothing changes;
- linking Redis is the cutover, and unlinking it is the rollback, each from the app's next restart;
- previews, tests and development have no `REDIS_URL` and behave as they do today.

**A second process.** Both `Procfile`s gain `sidekiq:` beside `worker:`. dokku starts a new non-web process type at scale 0, so the operator turns it on.

|                           | trailmap                               | trailmap-rails                 |
| ------------------------- | -------------------------------------- | ------------------------------ |
| Process                   | `sidekiq: node_modules/.bin/trailcrew` | `sidekiq: bundle exec sidekiq` |
| Settings                  | `config/sidekiq.yml`                   | `rails/config/sidekiq.yml`     |
| Concurrency               | 3                                      | 3                              |
| Shutdown timeout, phase 1 | 25 s                                   | 25 s                           |
| Shutdown timeout, phase 2 | 120 s                                  | 25 s                           |

**Shutdown.** dokku's stop timeout is per app and covers every process. 25 s fits under the 30 s both apps have now. 120 s does not, so phase 2 must not move the syncs until trailmap's is 150.

### Queue names

Each app has one queue, and its worker reads only that one: `trailmap` and `trailmap-rails`. Nothing reads `default`.

- A job goes to its own app's queue unless the caller names the other. To cross, a caller writes `TandemProbeJob.set({ queue: "trailmap-rails" })`.
- Only classes that exist in both apps may be sent across. A test in each app lists them.
- There is no queue that both workers read. Either worker could take such a job, so a check could not say which one ran it.
- The retry and scheduled sets are shared, which is safe. Either worker may move a due job, but only back to the queue the job names.

`ReleasePushJob` shows why the rule matters. Its class exists in both apps, but each app can read only the push subscriptions signed with its own key (`app/models/push-subscription.ts:25`). In the wrong worker it would find nothing and succeed, and the notification would be lost without an error.

### Retries and failure mail

**Active Job classes: `sidekiqOptions({ retry: 0 })` on `ApplicationJob`.** Active Job raises the error again after `after_discard`, so Sidekiq would add 25 retries of its own, each with a mail. With `retry: 0`, `retryOn` alone decides. 0 rather than `false` keeps the job in the dead set, where the Web UI shows it.

**Native classes: one death handler in each app.** Sidekiq calls it once, after the last retry (`lib/sidekiq/job-retry.ts:249`). It sends the same `OpsMailer` mail as `ApplicationJob`.

- It skips a job with `wrapped` set when that class exists in the app. Those are Active Job's, and `after_discard` has already run.
- It mails a job with `wrapped` set when the class does not exist. Active Job looks the class up before it runs the job, so `after_discard` never fires. This is what happens to a job sent to the wrong app, or queued before its class was renamed. The test is whether the class resolves, because the error differs: `UnknownJobClassError` in trails and `NameError` on the twin's Rails 8.0.2.
- It is registered for the worker only, so killing a job by hand in the Web UI sends no mail.
- The number of runs is `retry_count + 1`.
- A failed mail is logged and does not hide the job's own error.

**Bugsink.** The two apps report errors differently.

- **trailmap:** Sidekiq runs each job inside the app's reloader (`lib/sidekiq/trails.ts:20`), which reports an unhandled error to `Trails.error`, and trailmap subscribes to that. Both kinds of job are covered. The worker must flush Sentry before it exits, as `config/initializers/error-reporting.ts:40` does for Solid Queue.
- **Twin:** sentry-rails 7.3.0 wraps Active Job itself, so those failures are reported. It does not subscribe to `Rails.error` unless told to, so a native job's failure would reach nobody. The twin adds `sentry-sidekiq` 7.3.0 with the first native job.

A native job that is retried is reported on every failed attempt, and mailed once.

### When Redis is unreachable

|                                 | Phase 1                                                                                                 | Phase 2                                                                                 |
| ------------------------------- | ------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `REDIS_URL` unset in production | The web app uses Solid Queue for every job. The `sidekiq` process refuses to start.                     | Every process refuses to start, except in a preview.                                    |
| Redis down, web                 | Pages work. An enqueue raises, and `/mail-test` answers 502 with the reason, as it does now.            | The same. `POST /tasks-sync` and release events answer 5xx, and the caller must see it. |
| Redis down, running worker      | It logs, waits and reconnects.                                                                          | The same. Syncs due meanwhile are skipped until the next hour.                          |
| Redis down, during a deploy     | The new `sidekiq` container fails its check and the deploy fails. `ps:scale sidekiq=0` lets it through. | The deploy fails.                                                                       |

### Previews, development and tests

- **Previews never reach production's Redis.** They have no `REDIS_URL`, and `preview.sh` removes one if it finds it and stops if it cannot. The `sidekiq` process stays at dokku's default scale of 0, because a preview runs no worker, as decided in `docs/deploy.md:1330`. The button for the native job says the queue is not available.
- **CI** gets a `redis:8.2.1` service for the two suites that need it, named by `REDIS_TEST_URL`. Each test file uses its own database number. Without the variable those tests skip, so CI fails if the variable is missing.
- **The suites clear `REDIS_URL`**, so a test never writes to a real queue. A test that needs Sidekiq sets it to its own database on the CI Redis.

### Each app runs the other's jobs

Each app commits the queue entry it writes, for the Active Job path and the native path. Each suite runs the other's entry and checks that its own still matches the committed file. That replaces nothing in phase 1: the Solid Queue versions stay until phase 2.

### The Web UI

It is mounted at `/sidekiq` in both apps.

- **Who may open it:** the same person `viewerOf` recognises (`app/controllers/concerns/viewer.ts`), checked by a route constraint. trails awaits an async constraint. Everyone else gets 404. This matters because the loopback listener and the `fleet` network reach the app without Authelia, and the UI can delete jobs.
- **What it does not stop:** a program on the host can forge `Remote-User` when OpenID Connect is not configured. That is the existing rule for trailmap, and such a program could write to Redis directly.
- **Another person's session:** with OpenID Connect on, `Viewer` ends a session that belongs to someone other than the person Authelia let through. It does that in a `before_action`, which a route constraint never runs. So the constraint itself refuses a session unless its login matches `Remote-User`, and a missing `Remote-User` counts as no match. It does not sign the person out. The next ordinary page does.
- **CSRF:** the UI accepts a write only with `Sec-Fetch-Site: same-origin` (`lib/sidekiq/web.ts:141`). Browsers send that header over HTTPS or to localhost, and nginx passes it on. Over plain HTTP to another address, the buttons answer 403.
- **Session:** it stores its notices in the app's own session, under `skq_flash`. It needs no second cookie.
- **Assets:** the UI serves its own under `/sidekiq/stylesheets`, `/images` and `/javascripts`. Vite, propshaft and `public/` are not involved, and it sets its own content security policy.
- **Routes:** `sidekiq` joins the reserved owner names (`config/owner-names.ts:22`, `rails/app/models/owner.rb:6`), or `/:owner` would answer for it.
- **The log page:** the UI does not go through `ApplicationController`, so its writes are not on `/log`.
- **The Stop button:** it ends the worker with status 0. The restart policy is `on-failure:10`, so docker would not start it again. See open question 5.

To compare the two UIs, `rails/script/tandem` gains a mode that reads the same `/sidekiq` pages from both development servers over one Redis.

### Proving it: queue checks

Two probes run by hand prove little, so each app enqueues checks on a schedule. An hourly cron on the host calls a loopback endpoint in each app. Each call enqueues four checks: Active Job and native, to its own queue and to the other's.

Each check is a row in the hub database, which both apps share: who enqueued it, by which path, for which queue, when, which app ran it, when, and how many times. That gives eight rows an hour, and the gate is a query over them.

`/up/queues`, beside `/up/ready`, answers 503 when no live process reads the app's queue or its oldest job has waited more than five minutes. With no `REDIS_URL` it answers 200 and says so. `smoke-prod.sh` calls it in both apps.

### The gate between the phases

"Proven" means that all of these hold over 14 days in a row with both workers running. `sidekiq-phase-one-gate` records the numbers.

1. At least 2,500 of the 2,688 expected checks were enqueued, and every one ran in the app it was sent to.
2. 99% ran within 30 seconds, outside deploys.
3. Each app was deployed at least five times with its worker running. Every check that ran twice was in flight during a deploy.
4. In each app, a job that was running when a deploy stopped the worker was run again and finished.
5. Redis was restarted once. Both workers recovered without help, and pages kept working.
6. One Active Job failure and one native failure in each app sent exactly one mail each.
7. Each worker's memory on day 14 is at most 20% above day 2.
8. No open bug in trails, sidekiq or trailmap came from the phase 1 jobs.

What a miss means:

| Condition  | If it is missed                                                                                                                                    |
| ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1, 3, 4, 6 | A job was lost, misrouted, repeated or not reported. Fix it and start the 14 days again.                                                           |
| 2          | Find the cause and continue. The gate passes on the first 14 days in a row that meet it.                                                           |
| 5          | Fix it and repeat the restart. The 14 days continue, unless a check was lost, which is a miss of 1.                                                |
| 7          | Find the cause. If it is a leak, fix it and start again. If not, run 7 more days. Day 21 must be at most 5% above day 14, or the operator decides. |
| 8          | Fix and deploy it, then run at least 3 more days. If the bug lost, misrouted or repeated a job, start again.                                       |

### Phase 2: the schedule and the lock

Open-source Sidekiq has neither. The held commit has a hand-written version of each. They were written without Sidekiq Pro or Enterprise, and every later change follows that rule: nobody consults their source, and neither is a citation.

**The schedule** (`lib/recurring-schedule.ts`) is sound and can be reused.

- It runs in the worker and reads `config/recurring.yml`. Two workers during a deploy enqueue a run once, because the first to set a Redis key wins.
- A run that falls due with no worker up is skipped, as in Solid Queue.
- It needs one check: if the worker dies between setting the key and enqueueing, that hour is lost. The next hour covers it, so this is documented and not fixed.

**The lock** (`lib/job-lock.ts`) is not safe as written. Its holder is the job's id, so the same job can always take it again. Here is what a deploy does:

1. The old worker reaches its timeout and pushes the running sync back to the queue.
2. Node cannot interrupt the old run, which continues until the process exits.
3. The new worker, already up, takes the job. The id matches, so it gets the lock. Two syncs now run.
4. The old run ends and releases the lock, because the id still matches. A third sync could start.

The replacement:

- The value is the job's id plus a token for that one execution. Only the same execution can renew or release it.
- It lasts two minutes and is renewed every 30 seconds while the job runs, so a dead worker frees it in two minutes instead of two hours.
- **Held by a different job:** a `stats_sync` is dropped, as now. A `tasks_sync` is tried again after 15 seconds.
- **Held by an earlier execution of the same job:** it waits in place, asking every second. Dropping it would let the deploy cancel the sync. It must not be enqueued again either, because that raises `executions`, which `StatsSyncJob` uses to decide whether a retry is left (`app/jobs/stats-sync-job.ts:148`).

The wait ends in one of three ways:

1. **The lock is free.** The waiter takes it and runs.
2. **A different job took it first.** The waiter now follows the ordinary rule. A `stats_sync` is dropped, which loses nothing: the other job started later and syncs the same data. A `tasks_sync` is tried again after 15 seconds, so an `ingest` is never lost to another mode.
3. **Five minutes pass and the earlier execution still renews it.** The waiter raises `JobLock::Stuck`. dokku kills a stopped worker after 150 seconds, so this means that something is wrong. It is a failure like any other: `StatsSyncJob` mails it and `TasksSyncJob` reports it to Bugsink. The next hour's run tries again.

A job that blocks Node for two minutes would lose its lock. Sidekiq already treats a worker that blocks for 60 seconds as dead, so the syncs must not do that.

**`TasksSyncJob.isQueued`** queries Solid Queue's tables (`app/jobs/tasks-sync-job.ts:42`). The held version looks through Sidekiq's queue and scheduled set instead. It is reused, reading the `trailmap` queue and not `default`.

**A job can be lost.** Open-source Sidekiq takes a job out of Redis before running it. A worker that is killed outright loses its jobs, while Solid Queue keeps the row. For the syncs, the next hour repairs it. For a release notification, it is lost. Staying below dokku's stop timeout makes this rare. See open question 6.

### What the held commit contributes

| Part of `d9ca015f`                                                                                                               | Use                                                                                                           |
| -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `retry: 0`, `config/sidekiq.yml`, Redis in CI, `describeWithRedis`, the image smoke test, the crossing fixtures                  | Phase 1. The queue name changes from `default`.                                                               |
| Rack 3.2.4 in the twin                                                                                                           | Phase 1, as 3.2.8                                                                                             |
| `requireRedisUrl`                                                                                                                | Phase 1 for the worker only, phase 2 for every process                                                        |
| `RecurringSchedule`, `isQueued`, the `aroundPerform` hooks, removal of the queue database, the runbook "Moving from Solid Queue" | Phase 2                                                                                                       |
| `JobLock`                                                                                                                        | Phase 2, redesigned as above                                                                                  |
| A separate Redis database for the twin                                                                                           | Dropped. It contradicts the shared Redis.                                                                     |
| The `test` adapter in previews                                                                                                   | Phase 2. In phase 1 previews keep Solid Queue.                                                                |
| "After 25 seconds it goes back to the queue", and the sync jobs' mail settings                                                   | Out of date: trailmap#303 raised the timeout to 120 s, and #306 sends `TasksSyncJob` failures to Bugsink only |

It lacks a Web UI, a native job, queue names and a flush of Sentry on exit. Its conflicts with `main` are in the three job files, both production configs, `config/database.ts`, `package.json`, the twin's lockfile and two tests. Take the parts by hand; do not rebase it.

### What is lost when Solid Queue goes

trailmap is the only production user of `@blazetrails/solid-queue`. Removing it ends:

- running the port under real signals, deploys and restarts, which found the `bin/jobs` hang and the locked change counter now in RFC 0479;
- its recurring schedule and concurrency limits running every hour on SQLite;
- the check that Ruby's Solid Queue and the port read each other's rows.

The port's own test suite stays in trails. The third item is replaced before the removal, by a test in trails that runs both over one database (`solid-queue-runs-a-job-ruby-enqueued`, RFC 0351). The first two are not replaced. `a-production-app-survives-a-killed-worker-a-restart-and-a-term` (RFC 0479) covers part of the first. That is a real loss of coverage.

`rails-twin-solid-queue-matches-the-ported-version` (RFC 0136) has no purpose after phase 2. It is worth doing only if phase 1 is expected to last.

### Operations

**Redis.** One dokku service, `trailmap-redis`, linked to both apps, in database 0.

- **Version:** 7.0 or later. Pin `8.2.1`, which the host already runs.
- **Eviction:** `noeviction`. Any other policy can drop jobs, and Sidekiq warns about it at boot.
- **Persistence:** append-only file, synced every second. A crash loses about a second of jobs.
- **Backups:** none off the host. Nothing in it is a source of truth.
- **Access:** anyone who can write to it can run any job class with any arguments. Only these two apps are linked.

**Steps only the operator can take**, each in the runbook with its command:

1. Create the token, and store it in Actions and in the host file. Add the build option to trailmap.
2. Create and configure `trailmap-redis`, and link both apps.
3. Set `stop-timeout-seconds` to 150 on trailmap. This is overdue.
4. Scale `sidekiq` to 1 in each app. Later, scale `worker` to 0.
5. Install the hourly cron for the checks.
6. Route this RFC to trailmap in ringo's `STORY_REPOS` after it merges. Without it, its stories go to trails.
7. Spawn three stories by hand, because they are in backlog RFCs and never enter the ready queue. Spawn `sidekiq-package-is-renamed-trailcrew` before this RFC is active, and `sidekiq-releases-an-installable-tarball` once it has merged, since all of phase 1 in trailmap waits for it. Spawn `solid-queue-runs-a-job-ruby-enqueued` when the gate passes at the latest, since the removal waits for it.

**How to go back:**

|                              | Phase 1                                                                    | Phase 2                                                                                                                                                             |
| ---------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One app                      | `ps:scale sidekiq=0`, then unlink Redis. The probes return to Solid Queue. | Revert the PR that moved the job. Solid Queue is still installed until the last story.                                                                              |
| Jobs already in Redis        | They stay there. They are only checks.                                     | Drain the queue before reverting.                                                                                                                                   |
| After Solid Queue is removed | Not applicable                                                             | Revert the removal. `db:prepare` recreates the queue database, and the schedule starts again. The `/app/storage` mount must still be there, or be added back first. |

**Moving the syncs** happens in one deploy that takes them out of Solid Queue's schedule and puts them in Sidekiq's. It is started between :25 and :55, with no sync running, so neither schedule fires while both images are up.

## Constraints every story carries

- Both apps change in the same PR, unless the story gives a reason. A deliberate difference goes in `rails/DEVIATIONS.md`.
- A framework bug is fixed in trails, and a port bug in the sidekiq repository. Neither is worked around in trailmap.
- No Sidekiq code, source or fixture enters the trails repository, and no trails package depends on `@blazetrails/trailcrew`.

## Non-goals

- **Publishing to npm:** `sidekiq-publish-to-npm` has it.
- **Moving `StatsSyncJob` or `TasksSyncJob` to the twin:** they stay TypeScript only.
- **Jobs in previews:** already decided against.
- **Replacing Sidekiq Pro or Enterprise features in general:** only one schedule and one lock, for two jobs.
- **The Rails 8.1 move:** tracked separately and not needed.

## Alternatives considered

- **Replace Solid Queue in one step:** the held commit. The operator chose two phases.
- **A private package on npmjs.com:** the simplest install, with no extra step. It needs a paid plan and publishes the package, privately, to npm. It is the fallback if the tarball proves awkward.
- **Commit the tarball to trailmap:** the repository is public.
- **Redis databases 0 and 1:** neither app could run the other's jobs.
- **One shared queue name:** see "Queue names".
- **Hourly syncs from dokku's cron:** it starts a container for each run, outside the worker's shutdown handling and the lock. The worker's schedule needs no host setup.

## Rollout

Each story is one PR. Phase 2 depends on the gate.

1. **Install**
   1. `bump-trailmap-to-the-release-with-trails-12023` (RFC 0136), and `sidekiq-package-is-renamed-trailcrew` then `sidekiq-releases-an-installable-tarball` (RFC 0444)
   2. `trailmap-installs-the-private-sidekiq-package`
   3. `twin-bundles-the-sidekiq-gem`, at any time
2. **Beside Solid Queue**
   1. `probe-jobs-run-on-sidekiq-beside-solid-queue`
   2. `a-native-sidekiq-job-mails-once-when-it-dies`
   3. `both-apps-mount-the-sidekiq-web-ui`, at any time after the first
   4. `queue-checks-record-every-crossing`
   5. `shared-redis-is-linked-and-both-workers-run`, by the operator
3. **Gate:** `sidekiq-phase-one-gate`
4. **Replace Solid Queue**
   1. `release-push-job-runs-on-sidekiq`
   2. `sidekiq-jobs-get-a-schedule-and-a-lock`
   3. `the-hourly-syncs-run-on-sidekiq`, which also needs `deploy-checks-dokku-stop-timeout` (RFC 0136)
   4. `solid-queue-runs-a-job-ruby-enqueued` (RFC 0351), at any time
   5. `solid-queue-is-removed-from-both-apps`

`trailmap-worker-runs-sidekiq` (RFC 0136) is covered by the stories in step 4. The operator agreed on 2027-01-01 to close it as superseded.

## Verification

- Phase 1: the eight conditions of the gate, with at least 2,500 recorded checks.
- Phase 2: in the 7 days after the syncs move, at least 160 of 168 hourly runs of each sync finish, and no two runs of the same sync overlap.
- The end: `git grep -i 'solid.queue'` in trailmap finds only history in documents.

## Open questions

1. **Is the release tarball the right install route?** Recommendation: yes. A private npmjs.com package is the fallback.
2. **Who owns the token, and how long does it last?** Recommendation: a fine-grained token on the operator's account with the longest life GitHub allows, and its expiry date in `docs/deploy.md`. A GitHub App avoids expiry but adds a service to run.
3. **May a fork's pull request have failing CI and no preview?** Recommendation: yes. There are no forks today.
4. **Is 14 days the right length for the gate?** Recommendation: yes. It covers two weeks of deploys. Seven days would save a week and halve the evidence.
5. **Should workers restart after the Web UI's Stop button?** Recommendation: set the restart policy to `unless-stopped` in both apps. The policy covers every process in the app. Otherwise a stopped worker stays down until the next deploy.
6. **May a release notification be lost when a worker is killed outright?** Recommendation: yes. It is rare, and the release page still shows the release.
7. **Who may use the Web UI?** Recommendation: every viewer trailmap recognises, as for its other pages. The alternative is a list of names.
8. **Is the loss of Solid Queue's production use acceptable?** Recommendation: yes, once the test in trails exists. The alternative is to keep one job on Solid Queue for good, with its database and its process.

## Changelog

- 2027-01-01: initial RFC
- 2027-01-01: the port is installed under its new name, `@blazetrails/trailcrew`.
