---
title: "cold-schema-binds-test-fails-without-prepared-statements"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11942
claim: "2026-12-27T16:29:07Z"
assignee: "cold-schema-binds-test-fails-without-prepared-statements"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/test/cases/relation/cold-schema-binds.trails.test.ts:32-37`
("casts %s as a loaded one does", 4 cases) fails on MariaDB on `main`. #11932 added the test and
its MariaDB lanes were skipped, so nothing ran it there before it merged. Every later PR whose
diff runs `Active Record MariaDB Tests (2)` is red until it is fixed; the first was trails#11940.

```text
AssertionError: expected undefined to be 1
  packages/activerecord/test/cases/relation/cold-schema-binds.trails.test.ts:36:36
```

The `binds` helper (`:20-24`) reads the binds that `connection.toSqlAndBinds(relation.arel())`
answers. `toSqlAndBinds` collects binds only when `preparedStatements` is on
(`packages/activerecord/lib/connection-adapters/abstract/database-statements.ts:93`), and mysql2
runs with it off by default, so the list is empty. The comparison above it (`:35`) then passes on
two empty lists, and `(await binds(cold))[0]` is `undefined`. This is a gap in the test, not
evidence that the cast is wrong on MariaDB.

Reproduced locally with `main`'s vitest config against MariaDB 11: 4 failed, 13 passed. SQLite: 17
passed.

`arel-ast-convergence.trails.test.ts:50` and `update-all.trails.test.ts:43` guard the same read
with `ctx.skip(!(await Base.leaseConnection()).preparedStatements)`.

## Acceptance criteria

- The file passes on MariaDB with prepared statements off and on, and on SQLite and PostgreSQL.
- The cast is still asserted on the lane with prepared statements off, or the cases are skipped
  there the way the two files above do it.
