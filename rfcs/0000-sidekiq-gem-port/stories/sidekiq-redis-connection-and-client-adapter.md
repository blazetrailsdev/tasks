---
title: "Port RedisConnection and RedisClientAdapter"
status: draft
updated: 2026-12-22
rfc: "0000-sidekiq-gem-port"
cluster: sidekiq-core
packages: [sidekiq]
deps: [sidekiq-repo-and-license]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`redis_connection.rb` (124 lines) and `redis_client_adapter.rb` (119). `CompatMethods` uses `method_missing` to turn `conn.zadd(...)` into `call("ZADD", ...)`.

## Acceptance criteria

- [ ] Both files are ported, including the sentinel options and the ArgumentError for `namespace`.
- [ ] The 26 tests of `redis_connection_test.rb` are ported under their Ruby names and pass.
- [ ] `parity:api` lists no missing member in these files.
