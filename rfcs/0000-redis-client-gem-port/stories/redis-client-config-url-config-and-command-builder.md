---
title: "redis-client: port Config, URLConfig and CommandBuilder"
status: draft
updated: 2026-12-22
rfc: "0000-redis-client-gem-port"
cluster: redis-client-core
packages: [redis-client]
deps: [redis-client-errors-middlewares-circuit-breaker-and-pid-cache]
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`lib/redis_client/config.rb` (259 lines), `url_config.rb` (88) and `command_builder.rb` (118). `Config` in `packages/redis/lib/client.ts` hand-writes parts of the first two and differs from them, as `redis-config-url-config-fidelity` (RFC 0397) lists.

## Acceptance criteria

- [ ] The three files are ported, including `connection_prelude`, `driver_info`, `ssl_params` given as a proc, and `server_url`.
- [ ] `pnpm parity:api --package redis-client --missing` lists none of these files' members.
- [ ] The 29 tests of `config_test.rb` and 12 of `command_builder_test.rb` are ported under their Ruby names; `pnpm parity:test --package redis-client --missing` no longer lists them.
- [ ] Every case listed in `redis-config-url-config-fidelity` answers what Ruby does.
