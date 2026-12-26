---
title: "Port job metrics"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-api
packages: [sidekiq]
deps: [sidekiq-job-retry]
deps-rfc: []
est-loc: 500
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:13Z"
assignee: "sidekiq-metrics"
blocked-by: null
closed-reason: null
---

## Context

`metrics/{query,shared,tracking}.rb` (451 lines): execution histograms packed into Redis bitfields. `api.rb` requires `metrics/query`, so this comes before the API.

## Acceptance criteria

- [ ] The three files are ported.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The upstream tests are ported in `sidekiq-api-stats-and-queues`.
