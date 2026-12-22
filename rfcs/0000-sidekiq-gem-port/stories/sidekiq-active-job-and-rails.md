---
title: "Port the Active Job adapter, engine and job generator"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-rails
packages: [sidekiq]
deps: [sidekiq-job, sidekiq-test-helper-and-dummy-app]
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`active_job/queue_adapters/sidekiq_adapter.rb` (124 lines), `rails.rb` (63) and `generators/sidekiq/job_generator.rb` (71). The adapter defines itself on `ActiveJob::QueueAdapters`, as `@blazetrails/solid-queue` does, so trails needs no change and no dependency on this package.

## Acceptance criteria

- [ ] `queueAdapter = "sidekiq"` works in a trails app once the package is imported; without it, `lookup` still raises `NameError`.
- [ ] `active_job_adapter_test.rb` (12), `rails_test.rb` (3) and `job_generator_test.rb` (5) are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
