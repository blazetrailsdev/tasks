---
title: "Port JobUtil"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-config-capsule-component]
deps-rfc: []
est-loc: 200
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:03Z"
assignee: "sidekiq-job-util"
blocked-by: null
closed-reason: null
---

## Context

`job_util.rb` (118 lines): validation, normalising, and the strict-arguments check.

## Acceptance criteria

- [ ] The file is ported.
- [ ] `parity:api` lists no missing member in these files.

## Notes

Strict arguments ask whether a value survives a JSON round trip. `undefined`, `bigint`, `Date` and class instances have no Ruby counterpart in that check; each must be rejected.

The upstream tests define `Sidekiq::Job` classes and are ported in `sidekiq-job-tests`.
