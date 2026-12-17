---
title: "rails-8-1-4-1-activerecord-job-checkpoints"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps:
  - rails-8-1-4-1-activejob-continuation
deps-rfc: []
est-loc: null
priority: null
pr: trails#11533
claim: "2026-12-17T15:37:25Z"
assignee: "generated-authentication-tests-pass-in-a-generated-app"
blocked-by: null
closed-reason: null
---

## Context

Split from `rails-8-1-4-1-activerecord-other-remainder` (RFC 0377).

`vendor/rails/v8.1.4.1/activerecord/test/activejob/job_checkpoints_test.rb`
(JobCheckpointTest > "checkpoints in transactions raise", "checkpoints outside
transactions complete") needs `activerecord/lib/active_record/railties/job_checkpoints.rb`,
which builds on ActiveJob continuations (`ActiveJob::Continuation`), unported in
`packages/activejob/lib`.

## Acceptance criteria

- [ ] `ActiveRecord::Railties::JobCheckpoints` ported at its Rails path once continuations exist.
- [ ] Both tests ported under their Rails names and pass.
