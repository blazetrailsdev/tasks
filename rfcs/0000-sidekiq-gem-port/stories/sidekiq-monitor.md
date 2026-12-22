---
title: "Port sidekiqmon"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-api
packages: [sidekiq]
deps: [sidekiq-api-processes-and-work]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`monitor.rb` (143 lines) and `bin/sidekiqmon`.

## Acceptance criteria

- [ ] Both are ported.
- [ ] The 21 tests of `sidekiqmon_test.rb` are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
