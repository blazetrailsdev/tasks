---
title: "Port JobRetry"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-job-logger-and-exception-handling]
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

`job_retry.rb` (332 lines): the backoff formula, the retries-exhausted hooks and the dead set.

## Acceptance criteria

- [ ] The file is ported.
- [ ] `retry_test.rb` (36) and `retry_exhausted_test.rb` (12) are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
