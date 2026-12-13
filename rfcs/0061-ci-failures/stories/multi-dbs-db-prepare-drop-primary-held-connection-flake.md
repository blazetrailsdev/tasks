---
title: "multi-dbs: db:prepare missing-database test flakes on db:drop:primary (PG 'accessed by other users')"
status: done
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#10905
claim: "2026-12-13T02:19:58Z"
assignee: "adapter-lock-fallback-thread-arm-and-overlap"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/test/application/rake/multi-dbs.test.ts:860`, "db:prepare setups missing database without clearing existing one", failed on the nightly three times (GitHub issues #10712, #10761, #10903). The Rails counterpart is `vendor/rails/v8.1.4.1/railties/test/application/rake/multi_dbs_test.rb:1072-1090`.

It failed in two ways:

- **SQLite** (11-24, 11-25): `SQLite3::SQLException: no such table: dogs`. This test is now `skipIf(ARCONN !== "postgresql")`, matching Rails' `use_postgresql`, so this failure should not recur. Confirm that.
- **PostgreSQL** (11-29, run 46282245079): `bin/trails db:drop:primary` fails with `PG::ServerError: ERROR: database "railties_<pid>_test" is being accessed by other users`. Something still holds a connection to the primary DB when the subprocess tries to drop it. That could be the in-process booted app (`t.bootTrails()` plus `generateModelsForAnimals`), the pool of a preceding test, or the earlier `t.trails` subprocesses.

The nightly was green on 12-05 to 12-08, so the failure is intermittent.

## Acceptance criteria

- Find the connection that is still holding the primary DB at `db:drop:primary`, and release it the way Rails does. Rails' ensure block is `Dog.lease_connection.disconnect!`. Do not add a retry or a `pg_terminate_backend`.
- The test passes on the PG lane repeatedly. Run it with `--repeat` locally against your own compose stack.
