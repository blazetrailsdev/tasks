---
title: "Port Logger, Context, RingBuffer and Deploy"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-config-capsule-component]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`logger.rb` (87 lines), `ring_buffer.rb` (32) and `deploy.rb` (64). The gemspec asks for logger >= 1.7.0 and ruby-compat ports the 1.6.0 bundled with Ruby 3.3.11; nothing in these files uses a 1.7 feature.

## Acceptance criteria

- [ ] The files are ported with all four formatters.
- [ ] `logger_test.rb` (12), `ring_buffer_test.rb` (13) and `deploy_test.rb` (5) are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
