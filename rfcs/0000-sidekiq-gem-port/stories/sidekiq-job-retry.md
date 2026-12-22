---
title: "Port JobRetry"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-job]
deps-rfc: []
est-loc: 450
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
- [ ] Focused tests cover the backoff, exhaustion and the dead set.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The upstream tests for this code need the API or Active Job, so they are ported in `sidekiq-job-retry-tests`.
