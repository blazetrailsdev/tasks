---
title: "Port the API: the job sets"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-api
packages: [sidekiq]
deps: [sidekiq-api-stats-and-queues]
deps-rfc: []
est-loc: 550
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:34:48Z"
assignee: "sidekiq-api-sets"
blocked-by: null
closed-reason: null
---

## Context

`api.rb:590-985`: `SortedEntry`, `SortedSet`, `JobSet`, `ScheduledSet`, `RetrySet` and `DeadSet`.

## Acceptance criteria

- [ ] Lines 590-985 are ported.
- [ ] The `api_test.rb` tests for these classes, and the 3 of `dead_set_test.rb`, are ported under their Ruby names and pass.
