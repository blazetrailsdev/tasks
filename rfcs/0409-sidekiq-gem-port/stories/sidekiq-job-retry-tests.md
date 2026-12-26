---
title: "Port the retry tests"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-scheduled]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:57Z"
assignee: "sidekiq-job-retry-tests"
blocked-by: null
closed-reason: null
---

## Context

`retry_test.rb` requires `sidekiq/scheduled` and `sidekiq/api`.

## Acceptance criteria

- [ ] `retry_test.rb` (36) and `retry_exhausted_test.rb` (12) are ported under their Ruby names and pass.
