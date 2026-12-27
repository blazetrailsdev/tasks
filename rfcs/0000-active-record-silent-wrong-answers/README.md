---
rfc: "0000-active-record-silent-wrong-answers"
title: "Active Record: silent wrong answers and second databases"
status: draft
created: 2026-12-27
updated: 2026-12-27
owner: "@deanmarano"
packages:
  - actiontext
  - activemodel
  - activerecord
  - pg
  - ruby-compat
  - sqlite3
  - trailties
clusters:
  - queries-and-writes
  - casting-and-options
  - schema-and-migrations
  - second-databases
related-rfcs:
  - "0296-activerecord"
  - "0295-activemodel"
  - "0432-state-machines-gem-port"
  - "0466-ruby-symbols-in-data-positions"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number when this lands on main. -->

# RFC — Active Record: silent wrong answers and second databases

## Summary

Some Active Record calls return the wrong rows, or write the wrong value, without raising. Others send a second database's queries to the first one. This RFC takes 27 open stories of those two kinds, with a few schema and migration faults beside them, and holds each fix with a test that fails today.

## Motivation

Every story below was read, and every claim was compared with trails `main` at `1ed6a286ce` (2026-12-27). Three words say how far each fault was confirmed:

- **Ran:** I reproduced it by running that commit.
- **Read:** the code at that commit still has the shape the story describes. I did not run it.
- **Reported:** the story reports it, and I confirmed neither the cause nor the symptom.

**Wrong answers with no error (ran).** I ran these against the canonical schema on SQLite:

| Call                                                                 | Rails            | trails                                           |
| -------------------------------------------------------------------- | ---------------- | ------------------------------------------------ |
| `Post.excluding(q1, q2)`, with two relations                         | leaves out both  | leaves out `q1` only; the rows of `q2` come back |
| `BooleanType#cast` of the bytes `f`                                  | `false`          | `true`                                           |
| `updateAttribute("title", "z")` on a class with its own async writer | calls the writer | skips it and stores `z`                          |
| A class accessor read through a relation, `Klass.all().expireAfter`  | the value        | `undefined`; it is not a function either         |

**Wrong SQL that does raise (ran).**

- A model that sets `ignoredColumns`, over a table that does not exist, compiles `SELECT FROM "things"`, so the user sees a syntax error and not "no such table".
- `DecimalType#cast` of the bytes `1.5` raises a `TypeError`. The story describes endless recursion from the same line.
- A relation built before its schema is loaded compiles `ORDER BY "id"` with no table name, which is ambiguous in a join.

**A second database is easy to lose (reported, code read).** `connectsTo` is async in trails, so a class body cannot call it the way Rails apps do. The stories report three results of the same weakness: rolling back a migration on a second database runs on the first, a development reload drops an abstract class's connection, and `DATABASE_URL` does not stop the schema cache from trying the database in `config/database.ts`.

The stories with an estimate add up to 1,550 LOC. 10 of the 27 have no estimate, so that total is a floor, not a forecast.

## Design

### Rules for every story

- Start with a test that fails on `main`. For a query, assert the rows as well as the SQL, because a silent fault passes a test that only checks that nothing raised.
- Run it on SQLite, PostgreSQL and MariaDB when the fault is not in one adapter.
- Fix the shared cause. The writer stories (`set-attributes…`, `update-attribute…`, `record-constructor…`) are three callers of one Rails call, `public_send("name=", value)`. Design them together.

### Decided already

For a relation built on a cold schema, the operator ruled on 2026-12-27 that the type is looked up when the SQL is generated. trails#11932 shipped that for binds and ranges. `relation-built-on-a-cold-schema…` keeps the rest: the unqualified `ORDER BY`, types that force equality, and models other than the relation's own.

### Partly done already

`relation-with-no-columns-compiles-an-empty-select`: a plain relation over a missing table now selects `"table".*` (ran). The arm for `ignoredColumns` is left.

### `queries-and-writes` (9)

The call returns wrong rows, stores the wrong value, or compiles broken SQL.

- `excluding-inline-subquery-ignores-all-but-the-first-relation`: `excluding` honors every relation it is given. Ran.
- `relation-built-on-a-cold-schema-bakes-unqualified-order-and-uncast-binds`: a cold relation compiles the warm SQL. Ran for `ORDER BY`; partly done.
- `relation-with-no-columns-compiles-an-empty-select`: never compile `SELECT FROM`. Ran; partly done.
- `relation-reads-a-delegated-class-accessor-as-its-value`: a relation can read a class accessor. Ran.
- `update-attribute-bypasses-a-classs-own-writer`: `updateAttribute` calls the class's writer. Ran.
- `set-attributes-skips-a-rich-texts-async-body-writer`: `setAttributes` awaits an async writer. Read.
- `record-constructor-cannot-run-async-attribute-writer`: `new Record({ … })` with an attribute whose writer is async. Read; needs a decision.
- `serialized-create-with-async-coder-binds-undefined`: `create` does not store NULL for a column with an async coder. Reported.
- `serialized-async-coder-detection-without-probing-load`: find out that a coder is async without calling it. Read.

### `casting-and-options` (7)

Values and options that are accepted and then dropped or misread.

- `boolean-cast-of-a-binary-string-misses-false-values`: bytes holding a false value cast to `false`. Ran.
- `decimal-cast-of-a-binary-string-recurses-forever`: bytes holding a number cast to it. Ran.
- `encrypts-accepts-previous-option`: `encrypts` takes `previous`. Read.
- `nested-attributes-reject-if-all-blank-camelcase`: `rejectIf` takes `"allBlank"`. Read.
- `nested-error-attribute-key-drops-underscore`: nested error keys use the association's name. Read.
- `serializable-attributes-drops-module-owned-method-names`: serialization keeps an attribute that shares a module method's name. Read.
- `fixture-file-raw-rows-keeps-yaml-hash-rows`: YAML fixture rows stay as parsed. Read.

### `schema-and-migrations` (6)

Migrations and schema files that drop an argument or write a file that will not load.

- `pg-table-remove-unique-constraint-drops-its-options`: `t.removeUniqueConstraint` forwards every argument. Read.
- `schema-statements-siblings-raise-on-an-extra-positional`: schema statements raise on an extra argument. Read.
- `schema-dumper-rescue-comment-is-valid-typescript`: a dump that skips a table is still valid TypeScript. Read.
- `migration-files-skip-declaration-files`: `.d.ts` files are not migrations. Read.
- `table-name-pending-class-path-skips-abstract-classes`: an abstract class has no table name. Read.
- `sqlite-requires-reloading-and-queue-wake-under-the-pool-monitor`: the pool reads the SQLite adapter's own answer. Read.

### `second-databases` (5)

Every query, migration and reload reaches the database it names.

- `connects-to-is-synchronous-and-callable-from-a-class-body`: a class body can call `connectsTo`. Read.
- `migration-context-rollback-ignores-the-abstract-class-connection`: a rollback runs on the class's own database. Reported.
- `dev-reload-drops-established-connection-of-abstract-class`: a reload keeps an abstract class's connection. Reported.
- `schema-cache-warm-reaches-unmerged-database-config-under-database-url`: the schema warm-up uses the merged configuration. Read.
- `migrator-current-version-and-migration-context-connection`: port `Migrator.current_version` and `MigrationContext#connection`. Read.

## Non-goals

- **Query speed and tail latency:** RFC 0375.
- **Ruby Symbols in data positions:** RFC 0466 owns the `":name"` rules. A story here that meets one follows that RFC.
- **Types of Active Record methods:** they are in "Type-checking an app needs no casts". This RFC is about what happens at run time.
- **Copies of databases for test workers:** they are in "Testing an app".

## Alternatives considered

- **Split silent wrong answers and second databases into two RFCs:** each would be small, and `connectsTo` touches the same connection code as the reload and rollback stories.
- **Sort the stories by package:** that is how they are filed now, and it hides that three stories share one missing writer call.
- **Raise on a cold schema:** simpler, but the operator chose the late lookup on 2026-12-27.

## Rollout

1. **Merge.** The finalizer assigns this RFC its number.
2. **Ingest.** `tasks ingest` publishes the RFC to the shared database.
3. **Move the stories**, one command per cluster. `<rfc>` is the numbered directory name. `tasks rehome` does not set a story's `cluster:`, so set it to the cluster named here in a follow-up PR.

   ```bash
   # queries-and-writes
   tasks rehome \
     excluding-inline-subquery-ignores-all-but-the-first-relation \
     relation-built-on-a-cold-schema-bakes-unqualified-order-and-uncast-binds \
     relation-with-no-columns-compiles-an-empty-select \
     relation-reads-a-delegated-class-accessor-as-its-value \
     update-attribute-bypasses-a-classs-own-writer \
     set-attributes-skips-a-rich-texts-async-body-writer \
     record-constructor-cannot-run-async-attribute-writer \
     serialized-create-with-async-coder-binds-undefined \
     serialized-async-coder-detection-without-probing-load \
     --to <rfc>
   ```

   ```bash
   # casting-and-options
   tasks rehome \
     boolean-cast-of-a-binary-string-misses-false-values \
     decimal-cast-of-a-binary-string-recurses-forever \
     encrypts-accepts-previous-option \
     nested-attributes-reject-if-all-blank-camelcase \
     nested-error-attribute-key-drops-underscore \
     serializable-attributes-drops-module-owned-method-names \
     fixture-file-raw-rows-keeps-yaml-hash-rows \
     --to <rfc>
   ```

   ```bash
   # schema-and-migrations
   tasks rehome \
     pg-table-remove-unique-constraint-drops-its-options \
     schema-statements-siblings-raise-on-an-extra-positional \
     schema-dumper-rescue-comment-is-valid-typescript \
     migration-files-skip-declaration-files \
     table-name-pending-class-path-skips-abstract-classes \
     sqlite-requires-reloading-and-queue-wake-under-the-pool-monitor \
     --to <rfc>
   ```

   ```bash
   # second-databases
   tasks rehome \
     connects-to-is-synchronous-and-callable-from-a-class-body \
     migration-context-rollback-ignores-the-abstract-class-connection \
     dev-reload-drops-established-connection-of-abstract-class \
     schema-cache-warm-reaches-unmerged-database-config-under-database-url \
     migrator-current-version-and-migration-context-connection \
     --to <rfc>
   ```

4. **Activate**: `tasks rfc-status <rfc> active`, then mark each cluster's stories ready with `tasks status-set <id> ready`. A story with an unanswered question below stays in draft until the operator answers it.
5. **Order of work.** Start with `queries-and-writes`, because those faults damage data. In `second-databases`, do `connects-to-is-synchronous…` first, since it may change the shape of the reload and rollback fixes. The other two clusters can run at any time.

`serializable-attributes-drops-module-owned-method-names` is already `ready` and keeps that status.

This is the second of the five RFCs to activate, after "A new app works as generated".

## Verification

| Measure                                                                                                                                 | Now     | Target   |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------- | -------- |
| Rows of the wrong-answer table above that match Rails                                                                                   | 0 of 4  | 4 of 4   |
| Calls under "Wrong SQL that does raise" that match Rails                                                                                | 0 of 3  | 3 of 3   |
| Stories closed with a test that failed before the fix                                                                                   | 0 of 27 | 27 of 27 |
| Second-database steps (declare in a class body, migrate, roll back, reload, boot under `DATABASE_URL`) covered by one two-database test | 0 of 5  | 5 of 5   |

## Open questions

1. **What should `new Record({ body })` do when the writer is async?** A constructor cannot wait. It can keep raising and point to `create`, or hold the value until `save`. The operator has already ruled out parking work on the record for association writers. Recommendation: apply the same rule here, keep raising, and close the story as `PERMANENT:`.
2. **Can `connectsTo` be synchronous?** The adapter file is loaded with an awaited `import()`, which the operator ratified on 2026-10-08. Recommendation: record the configuration synchronously and load the adapter on first use; settle this before the story is marked ready.

## Changelog

- 2026-12-27: initial RFC
