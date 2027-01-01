---
title: "Solid Queue is removed from both apps"
status: draft
updated: 2027-01-01
rfc: "0488-trailmap-on-sidekiq"
cluster: replace-solid-queue
packages: ["solid-queue", "sidekiq", "activejob"]
deps: ["the-hourly-syncs-run-on-sidekiq", "solid-queue-runs-a-job-ruby-enqueued"]
deps-rfc: []
est-loc: 900
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, both apps.

## Context

By now no job uses Solid Queue. See the RFC, "What is lost when Solid Queue goes". Line numbers are trailmap `7980bacc` and sidekiq `212b277`.

The held commit `d9ca015f` removes most of it: `bin/jobs`, `config/queue.yml`, `db/queue_schema.ts`, the `queue` entry in `config/database.ts`, the `worker` process and their twins under `rails/`. It predates `SolidQueue.onWorkerExit` (`config/initializers/error-reporting.ts:40`) and the multi-repository stats sync. Most of this diff is deletions.

## Acceptance criteria

- [ ] Before this PR is opened, the syncs have run on Sidekiq for 7 days: at least 160 of 168 runs of each finished, and no two runs of one sync overlapped. The PR gives the numbers.
- [ ] The default adapter is `sidekiq` in both apps, and the per-class settings are gone. Previews use the `test` adapter. Development and tests are unchanged.
- [ ] Every production process refuses to start without `REDIS_URL`, except in a preview. The image build, which has none, still passes.
- [ ] No Solid Queue dependency, process, configuration, schema, database entry, fixture or health check is left in either app. `git grep -i 'solid.queue'` finds only history in documents.
- [ ] The stop timeout check in `scripts/deploy.sh` reads only `config/sidekiq.yml`. It fails when it cannot find a timeout, and does not pass silently.
- [ ] `rails/DEVIATIONS.md` describes the queue as it now is.
- [ ] `docs/deploy.md` gives the cutover, the rollback, and the removal of the `/app/storage` mount and its file after a week. Going back after that means adding the mount again.
- [ ] `worker` is at scale 0 before the deploy, and the old queue database has no unfinished job.
