---
title: "Port the API: the job sets"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-api
packages: [sidekiq]
deps: [sidekiq-api-stats-and-queues, sidekiq-job-retry]
deps-rfc: []
est-loc: 550
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`api.rb:590-985`: `SortedEntry`, `SortedSet`, `JobSet`, `ScheduledSet`, `RetrySet` and `DeadSet`.

## Acceptance criteria

- [ ] Lines 590-985 are ported.
- [ ] The `api_test.rb` tests for these classes, and the 2 of `dead_set_test.rb`, are ported under their Ruby names and pass.
