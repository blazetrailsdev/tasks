---
title: "redis: Config has no host on a unix socket, and sentinels default to 2 reconnect attempts"
status: in-progress
updated: 2026-12-22
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11711
claim: "2026-12-22T15:44:48Z"
assignee: "redis-blmovem-port"
blocked-by: null
closed-reason: null
---

## Context

Two defaults of redis-client's config (gem 0.24.0) are missing from `Config` in `packages/redis/lib/client.ts`. Both are from the review of trails#11687.

- With `path` set, redis-client has `@host = nil` (`lib/redis_client/config.rb:212-214`), so `socket.hostname = @config.host` (`lib/redis_client/ruby_connection.rb:136`) sends no SNI and checks no hostname. Here `config.host` still defaults to `"localhost"`, so `_tlsOptions` sends SNI `localhost` on a unix socket and verifies the certificate against it.
- `SentinelConfig` runs `client_config[:reconnect_attempts] ||= DEFAULT_RECONNECT_ATTEMPTS`, which is 2 (`lib/redis_client/sentinel_config.rb:8,67`). Here a sentinel `Config` without the option gets 0. `Redis.new` sets 1 when the key is absent (`vendor/redis/v6.1.1/lib/redis.rb:79`), so the default shows for an explicit `nil` or a `Config` built directly.

## Acceptance criteria

- [ ] `Config` with `path` has a null `host` and `port`, and TLS over a unix socket sends no SNI and does no hostname check. The certificate chain is still verified.
- [ ] A sentinel `Config` with no `reconnectAttempts`, or a null one, makes 2 attempts.
- [ ] A test covers each and fails without the change.
