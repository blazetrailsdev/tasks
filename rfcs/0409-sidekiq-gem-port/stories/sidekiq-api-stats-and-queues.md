---
title: "Port the API: Stats, Queue and JobRecord"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-api
packages: [sidekiq]
deps: [sidekiq-metrics, sidekiq-active-job-and-rails]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:34:54Z"
assignee: "sidekiq-api-stats-and-queues"
blocked-by: null
closed-reason: null
---

## Context

`api.rb:1-589`: `ApiUtils`, `Stats`, `Queue` and `JobRecord`.

## Acceptance criteria

- [ ] Lines 1-589 are ported.
- [ ] The `api_test.rb` tests for these classes, the 5 of `api_utils_test.rb` and the 9 of `metrics_test.rb` are ported under their Ruby names and pass.
- [ ] `Queue#each` and the other iterators are async iterables.
