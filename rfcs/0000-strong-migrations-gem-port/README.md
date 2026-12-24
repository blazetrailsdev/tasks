---
rfc: "0000-strong-migrations-gem-port"
title: "@blazetrails/strong-migrations: port strong_migrations 3.0.0 (stops unsafe migrations and prints the safe TypeScript one)"
status: draft
created: 2026-12-23
updated: 2026-12-23
owner: "@deanmarano"
packages:
  - strong-migrations
  - activerecord
  - pg
clusters:
  - strong-migrations-framework
  - strong-migrations-setup
  - strong-migrations-core
  - strong-migrations-checks
  - strong-migrations-timeouts
  - strong-migrations-safe
  - strong-migrations-app
  - strong-migrations-close
related-rfcs:
  - "0296-activerecord"
  - "0333-pg"
  - "0415-paper-trail-gem-port"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number at merge. -->

# RFC — `@blazetrails/strong-migrations`: port strong_migrations

## Summary

Port [strong_migrations](https://github.com/ankane/strong_migrations) 3.0.0 (tag
`v3.0.0`, commit `6556c578a895a585af27d0d5ed29acfda201c25f`, the latest release on
2026-12-23, MIT) to a new published package, `@blazetrails/strong-migrations`. It
stops a migration that would lock a table or break running code, and prints the safe
way to write it. An agent writing a migration reads that message as much as a person
does, so the printed code has to work in trails.

The target is every file in `lib` and all 239 upstream tests. The work is
28 stories, about 12,010 estimated lines with tests. Three of them fix gaps
in trails that would make the printed code fail to run or to type-check. The smallest
useful slice is 10 stories, about 5,120 lines (§ Rollout).

## Motivation

- **trails has nothing like it.** A search of `rfcs/`, `archive/` and trails for
  `strong_migrations` and `safety_assured` finds nothing.
- **It is widely used:** 92.1 million downloads on RubyGems (2026-12-23).
- **It is healthy.** The whole suite was run for this RFC on Active Record 8.1.4.1,
  the version trails mirrors, with ruby 3.3.11:

| Database               | Tests | Skipped |               Failures |
| ---------------------- | ----: | ------: | ---------------------: |
| PostgreSQL 17          |   239 |      34 |                      0 |
| MariaDB 11             |   239 |     122 |                      0 |
| MySQL 8                |   239 |     121 |                      0 |
| SQLite (not in its CI) |   239 |     127 | 54 failures, 46 errors |

23 tests are skipped on all three supported databases because they need Active Record
8.2. The other 216 all run on PostgreSQL or MariaDB, the two databases trails tests.

## Design

trails citations are at `e26a02cb74` (trails `main` on 2026-12-23). Gem citations use
the path the source will have once vendored, `vendor/strong-migrations/v3.0.0/`.
"Probed" means a throwaway script ran against built trails packages (a build from
2026-12-18), on SQLite, PostgreSQL 17 or MariaDB 11.

### 1. Source, package and enrollment

`vendor/sources.ts` gets `strong-migrations`: `ref: "v3.0.0"`,
`libPath: "lib/strong_migrations"`, `libEntryFile: "lib/strong_migrations.rb"`,
`extraLibPaths: ["lib/./generators"]`, `testPath: "test"`. The namespace
`StrongMigrations` is kept.

The package depends on `activerecord`, `activesupport` and `ruby-compat`. `trailties`
and `rake` are optional peers, imported only by the trailtie, the rake task and the
generator, so a script that uses Active Record alone does not load them. It joins
`SUITES` in `scripts/ci/sql-lanes.mjs:14`.

Every file in `lib` has a home:

| Ruby file                                                        | Story                                                                                                                  |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `strong_migrations.rb`                                           | `strong-migrations-config-and-entry`                                                                                   |
| `error_messages.rb`                                              | `strong-migrations-error-messages`                                                                                     |
| `checker.rb`                                                     | `strong-migrations-checker`, `strong-migrations-timeouts-and-retries`, `strong-migrations-invalid-indexes-and-analyze` |
| `migration.rb`                                                   | `strong-migrations-checker`                                                                                            |
| `checks.rb`                                                      | the seven `strong-migrations-checks-*` stories, `strong-migrations-code-samples` for its helpers                       |
| `adapters/abstract_adapter.rb`, `postgresql_adapter.rb`          | `strong-migrations-postgresql-adapter`                                                                                 |
| `adapters/mysql_adapter.rb`, `mariadb_adapter.rb`                | `strong-migrations-mysql-and-mariadb-adapters`                                                                         |
| `migrator.rb`                                                    | `strong-migrations-timeouts-and-retries`                                                                               |
| `safe_methods.rb`                                                | the two `strong-migrations-safe-by-default-*` stories                                                                  |
| `migration_context.rb`                                           | `strong-migrations-exception-cleanup`                                                                                  |
| `schema_dumper.rb`, `railtie.rb`, `tasks/strong_migrations.rake` | `strong-migrations-alphabetize-schema-and-trailtie`                                                                    |
| `generators/**` (generator and template)                         | `strong-migrations-install-generator`                                                                                  |
| `version.rb`                                                     | `strong-migrations-package-setup`                                                                                      |

### 2. How it hooks in

Importing the package registers `onLoad("active_record", …)`, which `prepend()`s
modules into `Migration`, `MigrationContext`, `Migrator` and `SchemaDumper`, as
`lib/strong_migrations.rb:97-104` does. `super` is `rbCallSuper`
(`packages/ruby-compat/lib/include.ts:1321`).

**The checks run from a prepended `methodMissing`.** Each typed forwarder in
`packages/activerecord/lib/migration.ts` calls `this.methodMissing(name, ...args)`
(`:1257`), so the hook sees it. Probed:

| Where the call is made                                               | Seen by the hook                                                                                       |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| directly in `change` / `up` / `down`, and `execute`                  | yes                                                                                                    |
| inside `reversible`, `revert(Klass)`, `revert(block)`, `transaction` | yes                                                                                                    |
| running `change` downwards                                           | yes, twice: once recording (`isReverting()` is true, so it counts as safe), once replaying the inverse |
| `t.*` inside `changeTable`                                           | only `changeTable` itself, as in Ruby; the gem stops the whole block for that reason                   |
| `(await this.connection).addColumn(…)`                               | no, as in Ruby                                                                                         |

**Six methods have no forwarder**, so a migration that calls one gets a `TypeError`,
not a check. The gem checks `addExclusionConstraint` and `renameSchema`, suggests
`addEnumValue`, and treats `commitDbTransaction` specially; `removeExclusionConstraint`
and `beginDbTransaction` are their pairs. trails has ruled that the forwarders stay
rather than become a Proxy (`packages/activerecord/CLAUDE.md` § "Records are not
Proxies"), so `migration-forwarders-for-strong-migrations` adds the six.

Three details the port must get right:

- **Loading a schema must skip the checks.** `Schema` is a migration, so its statements
  reach the hook (probed: `Schema.define` with `createTable(…, { force: true })`). Ruby
  returns early for `Schema` and `Schema::Definition` (`migration.rb:10`). Both tests are
  needed: a dumped schema is a `Schema.get(8.1)` class, which includes `Definition` but
  does not extend `Schema` (`packages/activerecord/lib/schema.ts:57-78`).

- **The block.** A forwarder passes a block as the last argument. Ruby's checks never
  see the block, so the hook takes it off before it calls `perform`. For
  `changeColumnNull` and `changeColumnDefault` a trailing function is the _default
  value_ and stays (probed: `changeColumnNull(t, c, false, () => "…")` arrives as four
  arguments).
- **`def self.up` migrations.** A static `up` in trails cannot call `this.addIndex`
  (probed: `TypeError`). The one upstream fixture that has it (`AddIndexUp`) calls
  `this.methodMissing("addIndex", …)`, as
  `packages/activerecord/test/cases/invertible-migration.test.ts:184` does.

A migration run by the `ar` command (`packages/activerecord-cli`) loads
`config/database.ts` and no initializers, so there the package must be imported from
that file. The README says so.

### 3. The messages: same words, TypeScript code

Of the 37 messages (`lib/strong_migrations/error_messages.rb`), 17 contain migration
classes, one contains a config line, and 19 are words only.

**The rule.** Whatever the reader would type or paste is trails code. Every other word
is Ruby's, byte for byte. This is the same call trails already made for the dumped
schema, which is TypeScript inside Rails' wording
(`packages/activerecord/CLAUDE.md` § "A dumped statement wraps its trailing options in
braces"). For `add_index`:

```text
Adding an index non-concurrently blocks writes. Instead, use:

export class AddIndexToUsers extends Migration.get(8.1) {
  static {
    this.disableDdlTransactionBang();
  }

  async change(): Promise<void> {
    await this.addIndex("users", "name", { algorithm: "concurrently" });
  }
}
```

| Ruby text                                                                 | trails text                                                                         |
| ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `class X < ActiveRecord::Migration[8.1]`                                  | `export class X extends Migration.get(8.1) {`, as the migration generator writes it |
| `disable_ddl_transaction!` in code                                        | `static { this.disableDdlTransactionBang(); }`                                      |
| `add_index :users, :name, algorithm: :concurrently`                       | `await this.addIndex("users", "name", { algorithm: "concurrently" });`              |
| `safety_assured { remove_column … }`                                      | `await this.safetyAssured(async () => { await this.removeColumn(…); });`            |
| `self.ignored_columns += ["name"]`                                        | `static { this.ignoredColumns = [...this.ignoredColumns, "name"]; }`                |
| `class User < ApplicationRecord`                                          | `export class User extends ApplicationRecord {`                                     |
| `config.active_record.partial_inserts = false`                            | `this.config.activeRecord.partialInserts = false;`                                  |
| `begin … ensure … end`                                                    | `try { … } finally { … }`                                                           |
| `-> { ... }`                                                              | `() => "..."`                                                                       |
| `sleep(0.01)` in a backfill                                               | `await new Promise((resolve) => setTimeout(resolve, 10));`                          |
| a method named in a sentence (`change_table`, `disable_ddl_transaction!`) | its trails name                                                                     |
| `safety_assured { ... } block` in a sentence                              | `safetyAssured(async () => { ... }) block`                                          |
| `Rails console`, `config/application.rb`                                  | `Trails console`, `config/application.ts`                                           |

- Message keys, check names and placeholders are option keys, so they are camelCase:
  `errorMessages.addIndex`, `enableCheck("removeIndex")`, `%{migrationName}`. A custom
  check receives the trails method name, `"addIndex"`.
- **A skipped argument is printed as `undefined`.** Ruby's
  `remove_check_constraint :users, name: "x"` is
  `this.removeCheckConstraint("users", undefined, { name: "x" })`, because the trails
  method has the options in the third place (`migration.ts:614`). The same goes for
  `addUniqueConstraint(…, { usingIndex })`. `commandStr` handles both.
- **One template changes shape.** `add_column_default_callable` prints
  `%{change_command}, -> { ... }`, adding an argument after a finished call. TypeScript
  needs it inside the parentheses, so there the placeholder holds the whole call.
- **The rule covers two strings outside `error_messages.rb`:** the SQLite warning
  (`checker.rb:176`) says `StrongMigrations.skipDatabase("primary")`, and the missing
  target version (`adapters/abstract_adapter.rb:68`) says `StrongMigrations.targetVersion`
  and `"animals"`. Text appended to a message by `checks.rb` has no code.
- Like the Ruby text, the sample has no imports.

**The receipt** is a section in `packages/strong-migrations/CLAUDE.md`, "Printed
migrations are TypeScript", holding the table above (Open question 2).

**Two tests keep it honest:**

1. **The words.** A committed JSON fixture holds the 37 Ruby messages. The test applies
   the table's replacements to each and requires the result to equal the trails
   message, so a changed word fails.
2. **The code.** For each message with a migration class, the test makes a real
   migration fail, cuts the sample out of the error, type-checks it, loads it from a
   temporary file and runs it with every check on. A sample that does not compile, does not run or is
   itself stopped fails the test. The test adds the imports and models a real app would
   have, and swaps the literal `"..."` in `addColumnDefaultCallable` for the failing
   migration's own default. `lockOption` cannot be reached before Active Record
   8.2, so its sample is built from the template and `commandStr`, and only type-checked.

**Type-checking already found gaps.** A hand-written copy of the samples was compiled
against trails' types:

- `removeIndex` rejects `algorithm` (`migration.ts:463-472`).
- `addReference` and `addBelongsTo` accept only a boolean for `index` and
  `foreignKey` (`:537-566`), so `{ index: { algorithm: "concurrently" } }` is an error
  although it runs.
- `addEnumValue` does not exist on `Migration`.

`migration-option-types-for-strong-migrations` fixes the first two and the forwarders
story the third. The rest of that copy compiled, including `safetyAssured` added to
`Migration` by the package through declaration merging.

### 4. Async and shared state

**`Checker.safe` must not be a plain class variable.** Ruby sets it, yields, and puts it
back (`lib/strong_migrations/checker.rb:26-34`). A trails migration can overlap two
blocks:

```ts
await Promise.all([
  this.safetyAssured(async () => {
    await this.addColumn("users", "a", "string");
  }),
  this.removeColumn("users", "b"),
]);
```

Probed with a class variable: the statement outside the block was treated as safe, and
after three overlapping calls the flag **stayed on for every later migration in the
process**. Probed with `IsolatedExecutionState.fork`
(`packages/activesupport/lib/isolated-execution-state.ts`): only the statements inside a
block were safe, and the flag was off afterwards.

So `Checker.safe` is an accessor over the key `strong_migrations_safe`, and
`Checker.safetyAssured` runs its body in `fork`, with `@inventedArm fork — PERMANENT`
(trails `docs/porting/promises.md` § "A thread-local block stack forks per async
block"). Ruby's save and restore stays inside the fork, because `fork` runs the block
without isolating it where the runtime has no async context.

Migrations for several databases run one after another
(`packages/activerecord/lib/tasks/database-tasks.ts:644-668`), so they do not overlap.

- **The checker's other state stays on the instance,** as in Ruby. Overlapping statements
  in one migration share its connection and transaction. The effects are small: a timeout
  set twice, a statement that is not retried, or a second `COMMIT`, which PostgreSQL
  answers with a warning. None of them lets an unsafe statement through.
- **`catch(:safe)` / `throw :safe`** are `kernelCatch` / `kernelThrow`
  (`packages/ruby-compat/lib/kernel-catch.ts`). A throw after an `await` was probed and
  ends only that statement.
- **Custom checks are awaited.** `addCheck` takes
  `function (this: Migration, method: string, args: unknown[])`, sync or async, called
  with `this` as the migration. An arrow function cannot see `stopBang`, so the generated
  initializer uses `function`.
- `safetyAssured` takes a block that returns a promise, so a forgotten `async` is a type
  error.

### 5. Transactions, timeouts and retries

- **`disableTransaction` commits the migration's transaction part-way**
  (`lib/strong_migrations/safe_methods.rb:137-142`), and `migrate` opens a new one at the
  end for the outer `COMMIT` to close (`migration.rb:3-7`). trails' transaction manager
  does not notice, as Rails' does not. Probed on PostgreSQL:

  | Case                                             | Result                                                                                                           |
  | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
  | commit, then `addIndex` concurrently, then begin | index built, version recorded, `openTransactions()` 1 throughout and 0 afterwards                                |
  | an error after the commit                        | the earlier statements stay, no version is recorded, `openTransactions()` is 0, the next migration runs normally |

  The second row is Ruby's behaviour too. PostgreSQL logs "there is no transaction in
  progress", as it does in the gem's own test run.

- **Retrying the whole migration** goes through a prepended `ddlTransaction`
  (`packages/activerecord/lib/migration.ts:1966`). Probed: with the table locked, three
  attempts, then `LockWaitTimeout`; once unlocked, the same migration ran. MariaDB's lock
  timeout is also raised as `LockWaitTimeout`.
- `MigrationProxy#migration` answers a promise (`migration.ts:1458`), so the override
  awaits it before it reads the checker.
- `Migration#connection` also answers a promise until the migration is running
  (`migration.ts:1031`), and this override runs before that, so the checker awaits it.
- `transactionTimeout` needs PostgreSQL 17, which is what trails' CI runs.
- `sleep` is `rbFSleep` (`packages/ruby-compat/lib/thread.ts:637`).

### 6. `safeByDefault`

The six rewrites are ported as they are. `changeColumnNull` with a default also
backfills in batches of 10,000 through an anonymous model
(`safe_methods.rb:77-133`). Probed inside a part-committed migration: the anonymous
class got the migration's own connection, and `inBatches` waited for its async block.

### 7. Databases

| Lane          | Covers                                                                        | Does not cover                         |
| ------------- | ----------------------------------------------------------------------------- | -------------------------------------- |
| PostgreSQL 17 | 205 of the 239 tests                                                          | the MySQL arms; Active Record 8.2 arms |
| MariaDB 11    | 117 tests, through `MariaDBAdapter`, which inherits most of the MySQL adapter | the PostgreSQL arms                    |
| SQLite        | trails tests: the warning below, and those that need no database              | everything else, as upstream           |
| MySQL         | no lane: `mysql-tests` is switched off (`scripts/ci/plan.mjs:585`)            | see below                              |

**MySQL only.** No upstream test needs MySQL: the one that MariaDB skips and MySQL runs
(`test_statement_timeout_float_ceil`) also runs on PostgreSQL. What the lanes cannot
reach is the five short methods `MariaDBAdapter` overrides: `name`, `min_version`,
`server_version`, `set_statement_timeout` and `add_column_default_safe?`. They get tests
with a stand-in connection, and the close-out runs the suite once against `mysql:8` by hand (Open question 3).

**SQLite.** The gem has no SQLite adapter. It prints "Unsupported adapter: SQLite" for
each migration and still runs the checks with cautious answers, so adding a column with
any default is stopped. That is ported unchanged. `skipDatabase("primary")` turns it off.

**Active Record 8.2 arms** (`enforced`, `lock`, and `algorithm` outside `add_index`)
are ported behind the gem's own version test, which reads trails'
`ActiveRecord.VERSION`. Their 23 tests are ported and skip, as they do in Ruby on 8.1,
and switch on when trails moves to 8.2. Their fixture migrations pass options trails'
types do not have yet, so those options are cast in the fixture.

### 8. The rest

- **`developer_env?`** reads `Trails.env` when an app is loaded
  (`TopLevel.Trails`, as `packages/activerecord/lib/connection-handling.ts:385` does),
  else `RACK_ENV`, else `"production"`.
- **Exception clean-up** (`migration_context.rb`) hides the cause, tidies the message and
  filters the backtrace on that one error object. In trails these are own properties of
  the error. Ruby reads `Rake.application.options.trace`; the `ar` command runs without
  rake, so the port treats a missing application as "no trace".
- **`alphabetizeSchema`.** trails builds a dumper with `static async new`
  (`packages/activerecord/lib/schema-dumper.ts:60`), so the module is prepended to the
  class side and overrides `new`. `WrappedConnection` uses `delegateMissingTo`
  (`packages/activesupport/lib/module-ext.ts:31`). Its overridden `send` forwards
  private methods; trails has none at run time and calls by name directly
  (`docs/porting/dispatch.md` § "A dispatch by name is spelled directly"), so `send` is a
  `PERMANENT` scoped skip. Probed on all three databases: the same dump with the columns
  sorted.
- **`autoAnalyze`, `removeInvalidIndexes`, `startAfter`, `enableCheck`, `disableCheck`,
  `skipDatabase`** port directly.
- **The generator** is `strong-migrations:install`, and writes
  `config/initializers/strong-migrations.ts`. **The rake task** is
  `strong-migrations:alphabetize-columns`.
- **Three error classes are missing from `@blazetrails/pg`:** upstream asserts
  `PG::DuplicateTable`, `PG::ForeignKeyViolation` and `PG::CheckViolation`, and trails
  answers their parent or `ServerError` (`packages/pg/lib/exceptions.ts:38-44`).
  `pg-error-classes-for-strong-migrations` adds them.

### 9. Tests

- **Tables.** trails' canonical-tables rule covers activerecord's own tests. A ported
  gem uses the tables its upstream suite creates (precedent: RFC
  `0415-paper-trail-gem-port` § Design 8). Here that is `users`, `new_users`, `orders`,
  `devices`, `cities_users`, `admins` and the partitioned `items`, in a database of the
  package's own per worker, as `packages/devise-security/test/dummy` has, because the
  tests rewrite `users` constantly.
- **Migrations.** Upstream's 188 small classes keep their file and class names, in
  `test/migrations/*.ts`.
- **Names.** Upstream names are kept. Tests with no upstream counterpart go in
  `*.trails.test.ts` files.

**TypeScript-only tests this RFC requires:** the two message tests in § 3; two overlapping
`safetyAssured` calls beside an unsafe statement, which must be stopped, with the flag off
afterwards; an async custom check that stops a migration; and a failure after
`disableTransaction` followed by a normal migration.

## Non-goals

- **A SQLite adapter:** upstream has none, and SQLite locks the whole file for any write.
- **Trilogy:** out of scope in trails (`packages/activerecord/CLAUDE.md` § "Trilogy is out
  of scope"). The gem's adapter-name pattern still matches it.
- **Checking inside `changeTable`:** the gem does not, and says so in its message.
- **A MySQL CI lane:** switching `mysql-tests` back on is its own decision.
- **New checks:** anything the gem does not check stays unchecked.

## Alternatives considered

- **Keep the Ruby samples.** This is the literal reading of "same message string".
  Rejected: the reader would paste code that cannot run.
- **Write trails' own message text.** Rejected: the words are correct, tested by years of
  use, and searchable.
- **Hook each forwarder instead of `methodMissing`.** Rejected: `methodMissing` is where
  Ruby hooks, and one hook covers any forwarder added later.
- **A lint rule over migration files.** It would work without a database, but could not see
  column types, constraints or the server version, which many checks need.

## Rollout

1. **Smallest useful slice.** On PostgreSQL, a migration that adds an index without
   `concurrently`, removes a column, changes a column's type, or renames a column or table
   is stopped with trails instructions, and `safetyAssured` lets it through:
   `vendor-strong-migrations-source`,
   `strong-migrations-package-setup`,
   `strong-migrations-config-and-entry`,
   `strong-migrations-error-messages`,
   `strong-migrations-test-support`,
   `strong-migrations-postgresql-adapter`,
   `strong-migrations-checker`,
   `strong-migrations-code-samples`,
   `strong-migrations-checks-indexes-removals-and-renames`,
   `strong-migrations-checks-change-column-text`

   Until `strong-migrations-exception-cleanup` in phase 5, the message appears under Active
   Record's "An error has occurred" heading, with a backtrace. Until phase 3, a safe change between number or time types is stopped too, which errs on
   the careful side.

2. **trails gaps:** `migration-forwarders-for-strong-migrations`,
   `migration-option-types-for-strong-migrations`,
   `pg-error-classes-for-strong-migrations`. They depend on nothing and can start with
   phase 1.
3. **MariaDB, MySQL and the other checks:**
   `strong-migrations-mysql-and-mariadb-adapters`,
   `strong-migrations-checks-change-column-numeric-and-time`,
   `strong-migrations-checks-add-column-and-default`,
   `strong-migrations-checks-references-and-foreign-keys`,
   `strong-migrations-checks-constraints-and-null`,
   `strong-migrations-checks-remove-index-and-reverts`
4. **Timeouts and safe by default:** `strong-migrations-timeouts-and-retries`,
   `strong-migrations-invalid-indexes-and-analyze`,
   `strong-migrations-safe-by-default-indexes-and-constraints`,
   `strong-migrations-safe-by-default-change-column-null`
5. **The app side:** `strong-migrations-multiple-databases`,
   `strong-migrations-exception-cleanup`,
   `strong-migrations-alphabetize-schema-and-trailtie`,
   `strong-migrations-install-generator`
6. **Close:** `strong-migrations-parity-closeout`

**A correction to the slice as first proposed:** not every one of those checks has a code
sample. Upstream prints code for adding an index and for removing a column. For changing a
type and for renaming, it prints six numbered steps, because no single migration does it
safely. The port prints the same steps.

## Verification

- `pnpm parity:api --package strong-migrations` at 100%, with one scoped skip
  (`WrappedConnection#send`) and no baseline rows.
- `pnpm parity:test` matches all 239 tests. On trails' lanes, 205 run on PostgreSQL and 117
  on MariaDB, the same as in Ruby.
- All 17 migration samples type-check, and 16 also run with the checks on; `lockOption`
  cannot run before Active Record 8.2.
- The overlapping-`safetyAssured` test fails if the flag is made a class variable.

## Open questions

1. **Should `trails new` include it?** Rails does not. **Recommendation: opt-in.** The
   default database of `trails new` is SQLite
   (`packages/trailties/lib/generators/app-base.ts:463`), where the gem prints a warning
   for every migration and stops any new column with a default. Including it only for
   `--database=postgresql` or `mysql` would avoid that, and is worth asking again once the
   port has been used.
2. **Is the message rule in § 3 right?** "Same words, trails code" departs from "same
   message string" for 17 samples, one config line and the names inside sentences.
   **Recommendation: yes**, recorded once in the package's `CLAUDE.md`.
3. **Is a hand-run enough for MySQL?** **Recommendation: yes.** Five short methods are
   MySQL only, and they also get tests with a stand-in connection. The alternative is a
   small `mysql:8` job for this package alone.

## Changelog

- 2026-12-23: initial RFC
