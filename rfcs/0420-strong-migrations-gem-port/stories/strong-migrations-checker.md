---
title: "Checker, safetyAssured and the migration hook"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-core
packages: ["strong-migrations"]
deps: ["strong-migrations-postgresql-adapter", "strong-migrations-error-messages"]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:27Z"
assignee: "strong-migrations-checker"
blocked-by: null
---

## Context

RFC § Design 2 and 4. Upstream: `lib/strong_migrations/checker.rb` (308 lines) without the
timeout, retry and invalid-index parts, `lib/strong_migrations/migration.rb` (45), and
`raise_error` (`checks.rb:532-545`). Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

trails APIs: `prepend` and `rbCallSuper` (`packages/ruby-compat/lib/include.ts:1960`,
`:1321`), `kernelCatch` / `kernelThrow` (`packages/ruby-compat/lib/kernel-catch.ts`),
`IsolatedExecutionState.fork`
(`packages/activesupport/lib/isolated-execution-state.ts`), `Migration#methodMissing`,
`revert` and `migrate` (`packages/activerecord/lib/migration.ts:1257`, `:874`, `:928`).

Probed: a schema's statements reach the hook, so the early return at `migration.rb:10` is
needed.

Probed: a plain class variable for `safe` lets an unguarded statement through and stays
on for every later migration.

## Acceptance criteria

- [ ] `Checker.safe` is isolated per async block with `fork`, with the receipt in RFC § Design 4.
- [ ] A test runs two overlapping `safetyAssured` blocks beside a statement that a custom check stops: it is still stopped, and `Checker.safe` is off afterwards. It fails with a class variable.
- [ ] A custom check added with `addCheck` can be sync or async, sees the migration as `this`, and stops it with `stopBang`.
- [ ] A statement inside `reversible`, `revert`, `transaction` and `execute` reaches the checks; a statement on the connection does not.
- [ ] A block passed to `createTable` is not seen as an argument; a function default passed to `changeColumnNull` is.
- [ ] Loading a schema runs no checks, tested for `Schema.define` and for a `Schema.get(8.1)` class with a custom check that stops the same statement in an ordinary migration.
- [ ] `SAFETY_ASSURED=1` in the environment turns the checks off.
- [ ] The unsupported-adapter warning names `StrongMigrations.skipDatabase("primary")` (RFC § Design 3).
- [ ] `safetyAssured` and `stopBang` are typed on `Migration` by declaration merging.
- [ ] Ported: `custom` and `unsupported_version` from `test/misc_test.rb` (2). `target_version_outside_developer_env` and `unsupported_adapter` need `checkExecute` and `checkCreateTable`, so `strong-migrations-checks-indexes-removals-and-renames` ports them.
- [ ] A trails test on SQLite prints the "Unsupported adapter: SQLite" warning and still runs a custom check.
