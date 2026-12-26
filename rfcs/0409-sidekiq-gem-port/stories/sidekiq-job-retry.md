---
title: "Port JobRetry"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-job]
deps-rfc: []
est-loc: 450
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:53Z"
assignee: "sidekiq-job-retry"
blocked-by: null
closed-reason: null
---

## Context

`job_retry.rb` (332 lines): the backoff formula, the retries-exhausted hooks and the dead set.

## Acceptance criteria

- [ ] The file is ported.
- [ ] Focused tests cover the backoff, exhaustion and the dead set.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The upstream tests for this code need the API or Active Job, so they are ported in `sidekiq-job-retry-tests`.
