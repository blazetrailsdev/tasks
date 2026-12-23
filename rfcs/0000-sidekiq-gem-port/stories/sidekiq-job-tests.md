---
title: "Port the job, job-util, scheduling, sharding and transactional tests"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-api-sets, sidekiq-transactional-client]
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The remaining tests of the enqueuing side.

## Acceptance criteria

- [ ] `job_test.rb` (20), `job_util_test.rb` (36), `scheduling_test.rb` (3), `sharding_test.rb` (4) and `transaction_aware_client_test.rb` (4) are ported under their Ruby names and pass.
