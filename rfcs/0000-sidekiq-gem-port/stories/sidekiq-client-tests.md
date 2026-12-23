---
title: "Port the client tests"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-api-sets]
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

`client_test.rb` (800 lines) checks what it enqueued through `Queue` and `ScheduledSet`.

## Acceptance criteria

- [ ] The 59 tests of `client_test.rb` are ported under their Ruby names and pass.
