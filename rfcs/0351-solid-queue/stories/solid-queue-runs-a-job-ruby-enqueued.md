---
title: "The port and Ruby's solid_queue run each other's jobs from one database"
status: draft
updated: 2027-01-01
rfc: "0351-solid-queue"
cluster: null
packages: ["solid-queue"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap is the only place that checks the port against Ruby's gem. Each of its two apps runs a `solid_queue_jobs` row the other wrote (trailmap `test/jobs/tandem-probe-job.test.ts`, `rails/test/jobs/tandem_probe_job_test.rb`, with fixtures in `test/fixtures/solid-queue/`). The `trailmap-on-sidekiq` RFC removes Solid Queue from both apps, and that check goes with it. `solid-queue-is-removed-from-both-apps` waits for this story.

trailmap's check is also weaker than it looks: its twin runs solid_queue 1.1.3, while the port is 1.7.2.

This story uses only Solid Queue, which is MIT. No Sidekiq code enters trails.

## Acceptance criteria

- [ ] A test runs Ruby's `solid_queue` 1.7.2 and `@blazetrails/solid-queue` over one database. Each side runs an immediate job, a scheduled job and a job with a concurrency limit that the other enqueued.
- [ ] A limit taken by one side holds for the other.
- [ ] Each side's schema for the queue database is accepted by the other.
- [ ] It runs in a CI job that has Ruby, and fails rather than skips there when Ruby or the gem is missing.
- [ ] Any difference found is fixed in the port or filed with the Ruby `file:line`.
