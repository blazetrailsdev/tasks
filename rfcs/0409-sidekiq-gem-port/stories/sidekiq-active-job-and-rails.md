---
title: "Port the Active Job adapter, engine, job generator and dummy app"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-rails
packages: [sidekiq]
deps: [sidekiq-job]
deps-rfc: []
est-loc: 600
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:34:34Z"
assignee: "sidekiq-active-job-and-rails"
blocked-by: null
closed-reason: null
---

## Context

`active_job/queue_adapters/sidekiq_adapter.rb` (124 lines), `rails.rb` (63), `generators/sidekiq/job_generator.rb` (71), and `test/dummy`, the small Rails app the CLI and Rails tests boot. The adapter defines itself on `ActiveJob::QueueAdapters`, as `@blazetrails/solid-queue` does, so trails needs no change and no dependency on this package.

## Acceptance criteria

- [ ] `queueAdapter = "sidekiq"` works in a trails app once the package is imported; without it, `lookup` still raises `NameError`.
- [ ] The dummy app boots on trails with Active Job, Active Record and Action Mailer.
- [ ] The rest of `test/helper.rb` is ported.
- [ ] The 4 tests of `job_generator_test.rb` are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The adapter and Rails tests use the API and testing modes, so they are ported in `sidekiq-testing`.
