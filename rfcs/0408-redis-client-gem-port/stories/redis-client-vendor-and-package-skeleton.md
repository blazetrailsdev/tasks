---
title: "Vendor redis-client v0.32.0 and add the @blazetrails/redis-client package"
status: in-progress
updated: 2026-12-25
rfc: "0408-redis-client-gem-port"
cluster: redis-client-setup
packages: [redis-client]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11846
claim: "2026-12-25T02:45:37Z"
assignee: "redis-client-vendor-and-package-skeleton"
blocked-by: null
closed-reason: null
---

## Context

`vendor/sources.ts` has no redis-client source. The gem is MIT, tag `v0.32.0`, SHA `f26d0fdf7bf5f99add0448aa5e2d94069f58c6e0`; its one runtime dependency, connection_pool, is already `@blazetrails/connection-pool`.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `redis-client` (`https://github.com/redis-rb/redis-client.git`, `ref: "v0.32.0"`, `libPath: "lib/redis_client"`, `libEntryFile: "lib/redis_client.rb"`, `testPath: "test"`).
- [ ] `packages/redis-client` exists with a `parity.config.ts`, NOTICE and `mirrors` row, and exports `VERSION` (`lib/redis_client/version.rb`).
- [ ] `hiredis-client/**`, a C driver, is out of scope in the parity config with a `PERMANENT` reason.
- [ ] `parity:api` and `parity:test` report a baseline for the package, and the measured counts replace the grep counts in the RFC README.
