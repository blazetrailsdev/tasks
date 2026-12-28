---
title: "Port RedisConnection and RedisClientAdapter"
status: in-progress
updated: 2026-12-28
rfc: "0409-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps:
  - sidekiq-parity-setup-findings
  - parity-api-credits-generated-members-of-a-plain-object-module
deps-rfc: []
est-loc: 300
priority: null
pr: sidekiq#13
claim: "2026-12-28T16:55:47Z"
assignee: "sidekiq-job"
blocked-by: null
closed-reason: null
---

## Context

`redis_connection.rb` (124 lines) and `redis_client_adapter.rb` (119). `CompatMethods` uses `method_missing` to turn `conn.zadd(...)` into `call("ZADD", ...)`.

## Acceptance criteria

- [ ] Both files are ported, including the sentinel options and the ArgumentError for `namespace`.
- [ ] `parity:api` lists no missing member in these files.
- [ ] A focused test runs commands through `CompatClient` against a real Redis.

## Notes

`redis_connection_test.rb` calls `reset!`, which builds a `Sidekiq::Config`, so it is ported in `sidekiq-test-helper-and-config-tests`.
