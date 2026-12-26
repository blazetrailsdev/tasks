---
title: "Port the client tests"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-api-sets]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:10Z"
assignee: "sidekiq-client-tests"
blocked-by: null
closed-reason: null
---

## Context

`client_test.rb` (800 lines) checks what it enqueued through `Queue` and `ScheduledSet`.

## Acceptance criteria

- [ ] The 59 tests of `client_test.rb` are ported under their Ruby names and pass.
