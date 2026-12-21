---
title: "redis: port ssl_params and a TLS RedisMock for ssl_test"
status: in-progress
updated: 2026-12-21
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11687
claim: "2026-12-21T21:19:31Z"
assignee: "redis-distributed-transactions-and-connection-tests"
blocked-by: null
closed-reason: null
---

## Context

`vendor/redis/v6.1.1/test/redis/ssl_test.rb:14-49` (`test_verified_ssl_connection`, `test_unverified_ssl_connection`, `test_verify_certificates_by_default`, `test_ssl_blocking`) start a TLS `RedisMock` with the certs in `vendor/redis/v6.1.1/test/support/ssl` and connect with `ssl: true, ssl_params: { ca_file: ... }`.

trails has neither half: `packages/redis/test/support/redis-mock.ts` `Server` constructor throws `NotImplementedError("RedisMock::Server ssl: is not ported")`, and `packages/redis/lib/client.ts` `Config` reads only `ssl` (passing `tls: {}` to ioredis) and drops `ssl_params` (`ca_file`, `cert`, `key`, `verify_mode`), which redis-client maps onto `OpenSSL::SSL::SSLContext` (redis-client `lib/redis_client/config.rb` `ssl_context`). The four tests are `it.skip` with `// BLOCKED: redis-ssl-params-and-tls-mock` in `packages/redis/test/redis/ssl.test.ts`.

## Acceptance criteria

- [ ] `RedisMock` starts a TLS server when given `ssl: true, ssl_params: { cert, key }` (test support may use `node:tls`).
- [ ] `Redis.new(ssl: true, ssl_params: { ca_file: })` verifies the server certificate against the CA file and raises `CannotConnectError` on an untrusted cert; certificates are verified by default.
- [ ] The four skipped tests in `packages/redis/test/redis/ssl.test.ts` run and pass; the `BLOCKED:` lines are gone.
