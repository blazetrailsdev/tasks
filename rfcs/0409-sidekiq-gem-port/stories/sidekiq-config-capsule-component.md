---
title: "Port Config, Capsule, Component and the Sidekiq module"
status: in-progress
updated: 2026-12-26
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps:
  [
    sidekiq-redis-connection-and-client-adapter,
    sidekiq-logger-ring-buffer-and-deploy,
    sidekiq-middleware,
  ]
deps-rfc: []
est-loc: 650
priority: null
pr: sidekiq#1
claim: "2026-12-26T19:35:23Z"
assignee: "sidekiq-config-capsule-component"
blocked-by: null
closed-reason: null
---

## Context

`sidekiq.rb` (161 lines), `config.rb` (341), `capsule.rb` (135), `component.rb` (132) and `loader.rb` (57).

## Acceptance criteria

- [ ] The files are ported. `Component#safe_thread` starts a ruby-compat `Thread`.
- [ ] `parity:api` lists no missing member in these files.

## Notes

`sidekiq.rb:30-38` requires files that later stories port; each of those stories adds its own import. `Capsule#fetcher` names `BasicFetch` (`capsule.rb:47`), which `sidekiq-fetch-and-processor` adds. The upstream tests are ported in `sidekiq-test-helper-and-config-tests`.
