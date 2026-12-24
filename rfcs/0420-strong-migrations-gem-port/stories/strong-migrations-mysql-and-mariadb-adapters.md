---
title: "MySQL and MariaDB adapters"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-core
packages: ["strong-migrations"]
deps:
  [
    "strong-migrations-checks-indexes-removals-and-renames",
    "strong-migrations-checks-change-column-text",
  ]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:15Z"
assignee: "strong-migrations-mysql-and-mariadb-adapters"
blocked-by: null
---

## Context

RFC § Design 7. Upstream: `lib/strong_migrations/adapters/mysql_adapter.rb` (111 lines)
and `mariadb_adapter.rb` (31), and the `case` in `checker.rb:227-245`. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

trails' MySQL lane is off (`scripts/ci/plan.mjs:585`), so the five methods MariaDB
overrides never run in CI. `isMariadb` is at
`packages/activerecord/lib/connection-adapters/abstract-mysql-adapter.ts:233`.

## Acceptance criteria

- [ ] Both files are ported, and the checker picks between them.
- [ ] The package runs on the MariaDB lane, and the tests ported so far pass there.
- [ ] `name`, `minVersion`, `serverVersion`, `setStatementTimeout` and `addColumnDefaultSafe` of `MySQLAdapter` have tests with a stand-in connection that records the SQL.
- [ ] `copyAlgorithm`'s sample passes the type-check-and-run test on MariaDB.
