---
title: "AR shared-fork re-runs: date helper translations, shard keys, active schema, YAML column"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

`scripts/ci/ar-non-isolated-cases.sh` re-runs failed files in isolated forks. In the CI runs of 2026-12-23, some files fail the shared fork in most runs and are hidden by that re-run. Seen before trails#11760 (runs 51367969518, 51375738847, 51379388799, 51384831758) and on it (51379747862, 51397140135), unless noted:

- `packages/activerecord/test/cases/date-helper-integration.trails.test.ts:9`, on SQLite 1/3, PostgreSQL 3/3 and MariaDB 2/3: `expected 'Translation missing: en.datetime.dist…' to be 'about 1 hour'`. The file reads actionview's `datetime.distance_in_words` translations. Unconfirmed lead: `resetI18n` (`packages/activerecord/test/support/i18n.ts`) replaces the I18n backend with an empty `Simple`, and `I18n.setBackend` is called in `i18n.trails.test.ts`, `validations/i18n-validation.test.ts`, `validations/i18n-generate-message-validation.test.ts` and `associations/has-many-associations.test.ts` or their support.
- `packages/activerecord/test/cases/connection-handling.trails.test.ts:234` "shard_keys and sharded?", on PostgreSQL 1/3 in three of the earlier runs: an earlier file leaves shards configured on `Base`.
- `packages/activerecord/test/cases/adapters/postgresql/active-schema.test.ts:33` "create database with encoding", on PostgreSQL 3/3 (51367969518, 51397140135): `CREATE DATABASE cannot run inside a transaction block`. The real `execute` ran in place of the one the `beforeEach` puts on `PostgreSQLAdapter.prototype`, which mirrors `vendor/rails/v8.1.4.1/activerecord/test/cases/adapters/postgresql/active_schema_test.rb:6-10`.
- `packages/activerecord/test/cases/coders/yaml-column.test.ts:24` "dumps nil as null and loads nil/blank as null", on PostgreSQL 2/3, one sighting (51397140135): `expected false to be null`.

`ar-non-isolated-cases-remove-rerun` is blocked on every such file being fixed.

## Acceptance criteria

- For each file, the test file that leaves the state behind is found, and restores it in its teardown as the Rails test does.
- `date-helper-integration.trails.test.ts`, `connection-handling.trails.test.ts` and `active-schema.test.ts` pass on the first, shared-fork attempt on every adapter, with no new entry in `AR_ISOLATED_CASES`.
- The `yaml-column` failure is reproduced and fixed, or no longer appears in a week of `AR non-isolated re-run` annotations on `main`.
