---
title: "PG has DuplicateTable, ForeignKeyViolation and CheckViolation"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-framework
packages: ["pg"]
deps: []
deps-rfc: []
est-loc: 110
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:14Z"
assignee: "pg-error-classes-for-strong-migrations"
blocked-by: null
---

## Context

RFC § Design 8. pg defines one class per SQLSTATE. trails has only the few it needed:
`ERROR_CLASSES` (`packages/pg/lib/exceptions.ts:38-44`) answers
`SyntaxErrorOrAccessRuleViolation` for `42P07` (probed) and falls back to `ServerError`
for class 23.

Upstream strong_migrations asserts the exact class of `error.cause` nine times:
`PG::DuplicateTable` in `test/add_index_test.rb:144,172`, `test/timeouts_test.rb:204` and
`test/safe_by_default_test.rb:31,38,46`; `PG::ForeignKeyViolation` at `:169`;
`PG::CheckViolation` at `:205` and `:276`.

The pg source of truth is `ext/errorcodes.def`, which the parity scan already reads.

## Acceptance criteria

- [ ] `PG.DuplicateTable` (42P07) extends `SyntaxErrorOrAccessRuleViolation`.
- [ ] `PG.IntegrityConstraintViolation` (class 23) exists, and `ForeignKeyViolation` (23503) and `CheckViolation` (23514) extend it.
- [ ] A PostgreSQL test raises each of the three through a real statement and checks the class of the error's `cause`.
- [ ] ActiveRecord still translates them to its own `ForeignKeyViolation`-family errors; its adapter tests pass.
