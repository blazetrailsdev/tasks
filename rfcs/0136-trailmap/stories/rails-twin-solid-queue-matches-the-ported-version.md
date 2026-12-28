---
title: "The Rails twin runs the solid_queue version trails ports"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`rails/Gemfile:15` pins `solid_queue` 1.1.3, while `@blazetrails/solid-queue` ports 1.7.2 (the trailmap worker logs itself as `SolidQueue-1.7.2`). The twin should run the version trails ports, as it does for Rails itself, or the two sides are compared across different queue behaviour. The pin dates from trailmap#106.

One known effect, found in trailmap#306: a 1.1.3 worker that stops runs `at_exit`, where sentry-ruby sends its pending events (`lib/sentry-ruby.rb:296` in 7.3.0). The review of that PR says that 1.7.2 forks end in `exit!(0)`, which skips `at_exit`; check it in the gem. If so, after the bump a job that fails just before a stop can lose its Bugsink event. The trails side already flushes from `SolidQueue.onWorkerExit` (`config/initializers/error-reporting.ts`).

## Acceptance criteria

- [ ] `rails/Gemfile` pins the `solid_queue` version that trails ports, with any queue schema change it needs, and each side still runs a job the other enqueued.
- [ ] If its forks skip `at_exit`, `rails/config/initializers/sentry.rb` flushes Sentry when a worker exits, with a test.
- [ ] `rails/DEVIATIONS.md`, "Only trails flushes Sentry when a worker exits", is removed or updated to match.
