---
title: "Port sidekiqmon"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-api
packages: [sidekiq]
deps: [sidekiq-api-processes-and-work]
deps-rfc: []
est-loc: 350
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:20Z"
assignee: "sidekiq-monitor"
blocked-by: null
closed-reason: null
---

## Context

`monitor.rb` (143 lines) and `bin/sidekiqmon`.

## Acceptance criteria

- [ ] Both are ported.
- [ ] The 21 tests of `sidekiqmon_test.rb` are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
