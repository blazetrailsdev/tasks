---
title: "ar-shared-fork-remaining-rerun-families"
status: in-progress
updated: 2026-12-06
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11187
claim: "2026-12-06T11:24:18Z"
assignee: "ar-shared-fork-remaining-rerun-families"
blocked-by: null
closed-reason: null
---

## Context

`AR non-isolated re-run` annotations from `main` between 2026-11-29T23:06Z and 2026-12-01T23:00Z (68 CI runs, all three lanes) name 124 distinct files, and every run re-runs some. The annotation count is a floor: GitHub keeps 10 warnings per step. The trails PR that closes `activestorage-s3-compose-hang-root-cause` removed three leaks: `trailties/console-sandbox.trails.test.ts` left `console_sandbox`'s checkout callback on `AbstractAdapter` (the setup `NotImplementedError` / "There isn't a pinned connection" cascade), 15 files called `Notifications.unsubscribeAll()` (0 events in `runtime-registry.trails.test.ts`, `log-subscriber.test.ts`, `explain.trails.test.ts`, `associations/association-scope-cache.trails.test.ts`), and `associations/has-one-associations.trails.test.ts` lacked Rails' `Account.destroyed_account_ids.clear` setup. These families were seen in run 46763798831 and are not fixed:

- `packages/activerecord/test/cases/counter-cache.test.ts` "counter_cache_column?": `Person.isCounterCacheColumn("cars_count")` is false. All three lanes, nearly every run. `_counterCacheColumns` is written by `packages/activerecord/lib/associations/builder/belongs-to.ts:57-58`. Rails: `vendor/rails/v8.0.5.2/activerecord/test/cases/counter_cache_test.rb:442-445`.
- `packages/activerecord/test/cases/canonical-model-seats.trails.test.ts`: `constGet(Object, "Comment" | "Tag" | "Post")` answers another class, so an earlier file seats a different class under a canonical name on `TopLevel` and does not restore it. SQLite and MariaDB.
- PostgreSQL only: `reserved-word.test.ts`, `statement-cache.test.ts`, `adapters/postgresql/explain.test.ts`, `adapters/postgresql/schema.test.ts`, `migration/exclusion-constraint.trails.test.ts` fail with `PG::UnableToSend: PQsendQuery another command is already in progress` (`packages/pg/lib/connection.ts:1260`), and `database-configurations/resolver.test.ts` with `ExclusiveConnectionTimeoutError`. `connection-pool.test.ts:822-824` logs a `ThreadError` from a dead thread earlier in the same fork.
- `relation/with.test.ts` "unscoping": `SubclassNotFound: Invalid single-table inheritance type: Firm is not a subclass of Company` (`packages/activerecord/lib/inheritance.ts:194`). It may be downstream of the pinned-connection cascade.
- `Notifications.unsubscribeAll` (`packages/activesupport/lib/notifications.ts:144`) has no Rails counterpart (`vendor/rails/v8.0.5.2/activesupport/lib/active_support/notifications.rb:265` has `unsubscribe` only). actionpack tests call it 4 times and activesupport tests twice.

## Acceptance criteria

- Re-collect the annotations from `main` after that PR merges, and drop from this list any file that no longer appears.
- For each family that remains, find the file that leaves the state behind and restore it there, as the Rails test does.
- Delete `Notifications.unsubscribeAll` and convert its remaining callers to unsubscribe their own subscriber.
