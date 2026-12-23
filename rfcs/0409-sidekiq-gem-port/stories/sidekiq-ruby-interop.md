---
title: "Test against Ruby Sidekiq on the same Redis"
status: draft
updated: 2026-12-22
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-closeout
packages: [sidekiq]
deps: [sidekiq-cli, sidekiq-api-processes-and-work]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Sharing a Redis with Ruby Sidekiq is what this port offers over Solid Queue, so it needs its own test. Upstream has none.

## Acceptance criteria

- [ ] CI runs Ruby Sidekiq 8.1.8 and the port on one Redis. Jobs enqueued by each run on the other: immediate, scheduled, retried and bulk.
- [ ] Each side's API lists the other's processes, retries and dead jobs correctly.
