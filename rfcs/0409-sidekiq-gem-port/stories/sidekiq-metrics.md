---
title: "Port job metrics"
status: draft
updated: 2026-12-22
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-api
packages: [sidekiq]
deps: [sidekiq-job-retry]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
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
