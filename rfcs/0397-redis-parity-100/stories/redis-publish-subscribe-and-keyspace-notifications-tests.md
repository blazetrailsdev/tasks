---
title: "redis: port publish_subscribe and keyspace_notifications integration tests"
status: in-progress
updated: 2026-12-23
rfc: "0397-redis-parity-100"
cluster: redis-tests
packages: ["redis"]
deps: ["redis-test-helper-harness"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11734
claim: "2026-12-23T00:26:12Z"
assignee: "redis-pipelining-commands-tests"
blocked-by: null
closed-reason: null
---

## Context

The keyspace-notifications classes are ported and unit-tested (trails#11604, #11617, #11622, #11633). Their server-backed integration tests are not, and neither is pub/sub. This story also takes the one `manager_test.rb` test left out of trails#11622, `test_owned_client_never_runs_the_source_clients_transport_retries` (`manager_test.rb:1098`); `Redis#keyspaceNotifications` now exists for it. `subscribe.rb`'s three missing members (guarded_read, data_ready?, writer_priority_wait) belong to `port-redis-client-and-rebase-redis-on-it` (the redis-client gem port RFC).

Measured on trails `origin/main` `cecb4e18b0` with `pnpm parity:test --package redis --missing` after a clean `pnpm build`.

- `vendor/redis/v6.1.1/test/redis/publish_subscribe_test.rb` — 15 missing
- `vendor/redis/v6.1.1/test/redis/keyspace_notifications_test.rb` — 10 missing
- `vendor/redis/v6.1.1/test/redis/keyspace_notifications/manager_test.rb` — 1 missing

## Acceptance criteria

- [ ] Port every Ruby test listed above into its convention TS file (`packages/redis/test/...`), keeping the Ruby names verbatim.
- [ ] Fix or port the source in `packages/redis/lib` wherever a ported test fails. Source and tests land in the same PR.
- [ ] Tests that cannot run on Node, or against the single `redis:7` CI service, get a `PERMANENT-SKIP` with a `docs/porting/runtime-facts.md` reason.
- [ ] `pnpm parity:test --package redis --missing` no longer lists these files.
