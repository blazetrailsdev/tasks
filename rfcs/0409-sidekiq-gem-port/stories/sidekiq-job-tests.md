---
title: "Port the job, job-util, scheduling, sharding and transactional tests"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-api-sets, sidekiq-transactional-client]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:00Z"
assignee: "sidekiq-job-tests"
blocked-by: null
closed-reason: null
---

## Context

The remaining tests of the enqueuing side.

## Acceptance criteria

- [ ] `job_test.rb` (20), `job_util_test.rb` (36), `scheduling_test.rb` (3), `sharding_test.rb` (4) and `transaction_aware_client_test.rb` (4) are ported under their Ruby names and pass.
