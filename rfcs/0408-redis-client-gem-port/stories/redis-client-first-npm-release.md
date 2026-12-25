---
title: "Publish @blazetrails/redis-client and @blazetrails/parity to npm"
status: done
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: sidekiq-prerequisites
packages: [redis-client]
deps:
  [
    port-redis-client-and-rebase-redis-on-it,
    redis-client-shared-client-tests,
    redis-client-client-pubsub-and-extras-tests,
    redis-client-connection-tests,
    redis-client-sentinel-tests,
    ruby-compat-handle-interrupt-masks,
    parity-package-publishes-and-matches-the-monorepo,
  ]
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11859
claim: "2026-12-25T21:15:13Z"
assignee: "redis-client-first-npm-release"
blocked-by: null
closed-reason: null
---

## Context

The Sidekiq repository installs trails packages from npm. A new package must be bootstrapped before trusted publishing can publish it (`docs/releasing.md`).

This is the RFC's last story, and it depends on all the others. The Sidekiq port's
first story depends on it, so nothing there starts before every prerequisite is
in a released version.

## Acceptance criteria

- [ ] `pnpm release:bootstrap` has run for the two new public packages, `@blazetrails/redis-client` and `@blazetrails/parity`. This is an operator step.
- [ ] redis-client reads 100% on `parity:api` and `parity:test`, as this RFC's Verification asks.
- [ ] A released version contains `@blazetrails/redis-client`, `@blazetrails/parity`, the rebased `@blazetrails/redis` and every `sidekiq-prerequisites` change.
- [ ] A scratch project outside the monorepo installs that version and runs `RedisClient.config(...).new_client.call("PING")` over TCP.
