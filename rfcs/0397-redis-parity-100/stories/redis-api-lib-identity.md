---
title: "redis-api-lib-identity"
status: in-progress
updated: 2026-12-25
rfc: "0397-redis-parity-100"
cluster: null
packages: []
deps:
  - port-redis-client-and-rebase-redis-on-it
  - redis-test-helper-harness
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11846
claim: "2026-12-25T05:20:31Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

Split from `redis-api-missing-keyspace-notifications-parser-and-more`, whose parser half shipped separately.
`vendor/redis/v6.1.1/lib/redis/lib_identity.rb` (`Redis::LibIdentity`) prepends to `RedisClient::Config#connection_prelude`
(lib_identity.rb:92-101, prepended at :110-111) to append `CLIENT SETINFO LIB-NAME/LIB-VER`. trails' redis client
(`packages/redis/lib/client.ts`, HELLO handshake near :380/:591) has no `connection_prelude` / `driver_info` seat yet.

Missing: `lib_identity.rb → lib-identity.ts`: connection_prelude, driver_info, ours?, setinfo_commands, combine, lib_name.

## Acceptance criteria

- [ ] `packages/redis/lib/lib-identity.ts` ports `LibIdentity` (constants MARKER, LIB_NAME, SEPARATOR, OWN_INFO, OWN_PREFIX, INVALID_CHARS and the six members) with the Ruby control flow.
- [ ] The client handshake runs the prelude so `CLIENT INFO` reports `lib-name=redis-rb`.
- [ ] Port the nine `test_lib_name_*` tests from `vendor/redis/v6.1.1/test/redis/internals_test.rb` (lib name set via client setinfo … lib name does not affect plain redis client configs) into `packages/redis/test/redis/internals.test.ts`, keeping the Ruby names verbatim. The "reported for sentinel clients" test can skip until `redis-sentinel-tests` lands.
- [ ] `pnpm parity:api --package redis --missing` no longer lists them.
