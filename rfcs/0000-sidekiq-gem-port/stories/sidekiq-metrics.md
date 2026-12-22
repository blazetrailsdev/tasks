---
title: "Port job metrics"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-api
packages: [sidekiq]
deps: [sidekiq-job-logger-and-exception-handling]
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

`metrics/{query,shared,tracking}.rb` (451 lines): execution histograms packed into Redis bitfields.

## Acceptance criteria

- [ ] The three files are ported.
- [ ] The 9 tests of `metrics_test.rb` are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
