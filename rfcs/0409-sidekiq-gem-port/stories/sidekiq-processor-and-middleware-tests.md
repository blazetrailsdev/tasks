---
title: "Port the processor, fetch, middleware and actor tests"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-server
packages: [sidekiq]
deps: [sidekiq-cli]
deps-rfc: []
est-loc: 700
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:23Z"
assignee: "sidekiq-processor-and-middleware-tests"
blocked-by: null
closed-reason: null
---

## Context

`processor_test.rb` and `actors_test.rb` require the CLI, and `middleware_test.rb` runs a Processor.

## Acceptance criteria

- [ ] `processor_test.rb` (19), `fetch_test.rb` (4), `actors_test.rb` (5), `middleware_test.rb` (9) and `current_attributes_test.rb` (7) are ported under their Ruby names and pass.
