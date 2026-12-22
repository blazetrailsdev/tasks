---
title: "Port the test helper and dummy app"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-setup
packages: [sidekiq]
deps: [sidekiq-config-capsule-component]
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

`test/helper.rb` (`reset!`, `capture_logging`) and `test/dummy`, a small Rails app that the CLI and Rails tests boot.

## Acceptance criteria

- [ ] `reset!` flushes a database reserved for the test worker, so test files can run in parallel.
- [ ] The dummy app boots on trails with Active Job, Active Record and Action Mailer.
