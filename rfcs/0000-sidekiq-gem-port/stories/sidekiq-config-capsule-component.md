---
title: "Port Config, Capsule, Component and the Sidekiq module"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-redis-connection-and-client-adapter]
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

`sidekiq.rb` (161 lines), `config.rb` (341), `capsule.rb` (135), `component.rb` (132) and `loader.rb` (57).

## Acceptance criteria

- [ ] The files are ported. `Component#safe_thread` starts a ruby-compat `Thread`.
- [ ] `config_test.rb` (8), `capsule_test.rb` (4), `loader_test.rb` (2) and `sidekiq_test.rb` (15) are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.

## Notes

The tests need `reset!`; port the small part they use here and let `sidekiq-test-helper-and-dummy-app` finish it.
