---
title: "Port the retry tests"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-scheduled]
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

`retry_test.rb` requires `sidekiq/scheduled` and `sidekiq/api`.

## Acceptance criteria

- [ ] `retry_test.rb` (36) and `retry_exhausted_test.rb` (12) are ported under their Ruby names and pass.
