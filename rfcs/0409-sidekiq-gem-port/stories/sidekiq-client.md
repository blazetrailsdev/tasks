---
title: "Port Client"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-job-util]
deps-rfc: []
est-loc: 400
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:02Z"
assignee: "sidekiq-client"
blocked-by: null
closed-reason: null
---

## Context

`client.rb` (306 lines): `push`, `push_bulk`, `cancel!` and `via`.

## Acceptance criteria

- [ ] The file is ported.
- [ ] The JSON written to Redis has the same keys and value types as Ruby Sidekiq's.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The upstream tests for this code need the API or Active Job, so they are ported in `sidekiq-client-tests`.
