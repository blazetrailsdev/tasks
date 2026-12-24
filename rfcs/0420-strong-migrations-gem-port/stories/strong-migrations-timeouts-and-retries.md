---
title: "Lock, statement and transaction timeouts, and lock retries"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-timeouts
packages: ["strong-migrations"]
deps:
  [
    "strong-migrations-mysql-and-mariadb-adapters",
    "migration-forwarders-for-strong-migrations",
    "pg-error-classes-for-strong-migrations",
  ]
deps-rfc: []
est-loc: 680
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:41Z"
assignee: "strong-migrations-timeouts-and-retries"
blocked-by: null
---

## Context

RFC § Design 5. Upstream: `lib/strong_migrations/migrator.rb` (25 lines), the timeout and
retry parts of `checker.rb` (36-150, 160-170, 196-217, 255-272), and
`test/timeouts_test.rb`. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

trails APIs: `Migrator#ddlTransaction` and `isUseTransaction`
(`packages/activerecord/lib/migration.ts:1966`, `:1975`), `MigrationProxy#migration`
(`:1458`, answers a promise), `LockWaitTimeout` (`packages/activerecord/lib/errors.ts:280`),
`rbFSleep` (`packages/ruby-compat/lib/thread.ts:637`).

## Acceptance criteria

- [ ] The prepended `ddlTransaction` retries the whole migration when it runs in a transaction; a single statement is retried when it does not.
- [ ] 17 of the 18 cases in `timeouts_test.rb` are ported. The last, `lock_timeout_retries_add_index_remove_invalid_indexes`, belongs to the next story.
- [ ] A migration that has called `commitDbTransaction` is not rerun: its body runs once.
- [ ] Asking for a migration's checker before the migration runs awaits its connection.
- [ ] The tests set `lockTimeoutRetryDelay` to 0, so none sleeps.
