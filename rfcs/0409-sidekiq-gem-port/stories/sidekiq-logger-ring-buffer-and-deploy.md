---
title: "Port Logger, Context, RingBuffer and Deploy"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-redis-connection-and-client-adapter]
deps-rfc: []
est-loc: 250
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:36:07Z"
assignee: "sidekiq-logger-ring-buffer-and-deploy"
blocked-by: null
closed-reason: null
---

## Context

`logger.rb` (87 lines), `ring_buffer.rb` (32) and `deploy.rb` (64). `Config#logger` builds a `Sidekiq::Logger` (`config.rb:306`), so this comes first. The gemspec asks for logger >= 1.7.0 and ruby-compat ports the 1.6.0 bundled with Ruby 3.3.11; nothing in these files uses a 1.7 feature.

## Acceptance criteria

- [ ] The files are ported with all four formatters.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The upstream tests are ported in `sidekiq-test-helper-and-config-tests`.
