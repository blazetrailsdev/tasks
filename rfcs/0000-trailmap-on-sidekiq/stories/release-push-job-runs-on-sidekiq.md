---
title: "ReleasePushJob runs on Sidekiq in both apps"
status: draft
updated: 2027-01-01
rfc: "0000-trailmap-on-sidekiq"
cluster: replace-solid-queue
packages: ["sidekiq", "activejob"]
deps: ["sidekiq-phase-one-gate"]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, both apps.

## Context

`ReleasePushJob` exists in both apps, and each app can read only the subscriptions signed with its own key (`app/jobs/release-push-job.ts:25`, `app/models/push-subscription.ts:25`). In the other app's worker it would find nothing and succeed. Line numbers are trailmap `7980bacc` and sidekiq `212b277`.

It is enqueued once for each subscription (`app/controllers/release-events-controller.ts:39`, `rails/app/controllers/release_events_controller.rb:27`) and retries three times through `retryOn` (`app/jobs/release-push-job.ts:19`). Sidekiq keeps those retries in the scheduled set.

A worker killed outright loses the job. The RFC's open question 6 covers that.

## Acceptance criteria

- [ ] The job uses Sidekiq and its own app's queue in both apps, by the same rule as the probes.
- [ ] It is not on the list of jobs that may cross, and a test fails if it is enqueued to the other queue.
- [ ] Three failed attempts with a real worker send one mail. An attempt that succeeds after one failure sends none.
- [ ] When Redis is down, the release event request answers 5xx and its caller sees it.
- [ ] After the deploy, a release notification arrives from each app.
