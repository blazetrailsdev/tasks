---
title: "activerecord: drop the remaining no-op driver limits and newRawTestAdapter from the test support"
status: draft
updated: 2026-12-29
rfc: "0296-activerecord"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 70
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11993 showed that the driver limits passed by the activerecord test helpers do nothing, and removed them from `packages/activerecord/test/support/test-adapter.ts`. Two places still pass them:

- `packages/activerecord/test/cases/adapters/abstract-mysql-adapter/connection.test.ts:54,67,79` passes `connectionLimit: 1`.
- `packages/activerecord/test/support/template-global-setup.ts:266-267` passes `connectionLimit: 1` and `flags: ["FOUND_ROWS"]`.

`connectionLimit` is in `NOT_DRIVER_OPTIONS`, which `Client#connect` deletes (`packages/mysql2/lib/client.ts:509-510,940-942`). `Mysql2Adapter` always adds `FOUND_ROWS` (`packages/activerecord/lib/connection-adapters/mysql2-adapter.ts:93-102`). On MariaDB 11, adapters with and without both options opened one server connection and sent identical handshake flags.

The same helper file still exports `newRawTestAdapter`, which Rails has no counterpart for. A Rails test takes its adapter from a pool built inline (`vendor/rails/v8.1.4.1/activerecord/test/cases/connection_pool_test.rb:19-31`). Its only callers are the two tests in `packages/activerecord/test/cases/test-adapter.trails.test.ts`, which test only that helper. trails#11993 kept it because it was outside that story.

## Acceptance criteria

- [ ] No activerecord test or support file passes `connectionLimit` or `flags: ["FOUND_ROWS"]` to an adapter, except tests about the flags themselves.
- [ ] `newRawTestAdapter`, `_primaryConfiguration` and the adapter imports are deleted from `test-adapter.ts`, with `test-adapter.trails.test.ts`.
- [ ] The SQLite, PostgreSQL and MariaDB lanes stay green.
