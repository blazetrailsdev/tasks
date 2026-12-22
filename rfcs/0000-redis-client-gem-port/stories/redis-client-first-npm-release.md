---
title: "Publish @blazetrails/redis-client to npm"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: sidekiq-prerequisites
packages: [redis-client]
deps: [port-redis-client-and-rebase-redis-on-it, parity-tooling-runs-outside-the-monorepo]
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The Sidekiq repository installs trails packages from npm. A new package must be bootstrapped before trusted publishing can publish it (`docs/releasing.md`).

## Acceptance criteria

- [ ] `pnpm release:bootstrap` has run for each new public package. This is an operator step.
- [ ] A released version contains `@blazetrails/redis-client`, the rebased `@blazetrails/redis` and every `sidekiq-prerequisites` change.
- [ ] A scratch project outside the monorepo installs that version and runs `RedisClient.config(...).new_client.call("PING")` over TCP.
