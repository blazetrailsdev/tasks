---
title: "Port the test helper and the config, connection and logger tests"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: [sidekiq-config-capsule-component]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:34Z"
assignee: "sidekiq-test-helper-and-config-tests"
blocked-by: null
closed-reason: null
---

## Context

`test/helper.rb`: `reset!` and `capture_logging`. Its last lines load `sidekiq/rails` and Active Job; `sidekiq-active-job-and-rails` adds those. With `reset!` in place, the tests that need only the core classes can run.

## Acceptance criteria

- [ ] `reset!` flushes a database reserved for the test worker, so test files can run in parallel.
- [ ] `redis_connection_test.rb` (26), `config_test.rb` (8), `capsule_test.rb` (4), `loader_test.rb` (2), `sidekiq_test.rb` (15), `logger_test.rb` (12), `ring_buffer_test.rb` (13) and `deploy_test.rb` (5) are ported under their Ruby names and pass.
