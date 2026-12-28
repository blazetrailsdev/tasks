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
  - "0136-trailmap"
  - "0375-request-path-tail-latency-and-gc-promotion"
  - "0385-twitter-clone-full"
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

- **Ran:** the fault was reproduced by running that commit.
- **Read:** the code at that commit still has the shape the story describes. It was not run.
- **Reported:** only the story says so. Neither the cause nor the symptom was confirmed.

**Wrong answers with no error (ran).** I ran these against the canonical schema on SQLite:

| Call                                                                 | Rails            | trails                                           |
| -------------------------------------------------------------------- | ---------------- | ------------------------------------------------ |
| `Post.excluding(q1, q2)`, with two relations                         | leaves out both  | leaves out `q1` only; the rows of `q2` come back |
| `BooleanType#cast` of the bytes `f`                                  | `false`          | `true`                                           |
| `updateAttribute("title", "z")` on a class with its own async writer | calls the writer | skips it and stores `z`                          |
| A class accessor read through a relation, `Klass.all().expireAfter`  | the value        | `undefined`; it is not a function either         |

**Calls that fail with the wrong error, or with broken SQL (ran).**

- A model that sets `ignoredColumns`, over a table that does not exist, compiles `SELECT FROM "things"`, so the user sees a syntax error and not "no such table".
- `DecimalType#cast` of the bytes `1.5` raises a `TypeError`. The story describes endless recursion from the same line.
- A relation built before its schema is loaded compiles `ORDER BY "id"` with no table name, which is ambiguous in a join.

**A second database is easy to lose (read).** `connectsTo` is async in trails, so a class body cannot call it the way Rails apps do. The stories report, and nobody has run, three results of the same weakness: rolling back a migration on a second database runs on the first, a development reload drops an abstract class's connection, and `DATABASE_URL` does not stop the schema cache from trying the database in `config/database.ts`.

The stories with an estimate add up to 1,550 LOC. 10 of the 27 have no estimate, so that total is a floor, not a forecast.

### Where the stories come from

The stories sit in these package RFCs until they are moved: 0296-activerecord (22), 0295-activemodel (3), 0357-trailties (2).

## Design

### Rules for every story

- Start with a test that fails on `main`. For a query, assert the rows as well as the SQL, because a silent fault passes a test that only checks that nothing raised.
- Run it on SQLite, PostgreSQL and MariaDB when the fault is not in one adapter.
- Fix the shared cause. The writer stories (`set-attributes…`, `update-attribute…`, `record-constructor…`) are three callers of one Rails call, `public_send("name=", value)`. Design them together.

### Decided already

For a relation built on a cold schema, the operator ruled on 2026-12-27 that the type is looked up when the SQL is generated. trails#11932 (RFC 0432) shipped that for binds and ranges. `relation-built-on-a-cold-schema…` keeps the rest: the unqualified `ORDER BY`, types that force equality, and models other than the relation's own.

### Partly done already

`relation-with-no-columns-compiles-an-empty-select`: a plain relation over a missing table now selects `"table".*` (ran). The arm for `ignoredColumns` is left.

### Edits to the story files

- `decimal-cast-of-a-binary-string-recurses-forever`: say that the cast raises a `TypeError`. It does not recurse.
- `record-constructor-cannot-run-async-attribute-writer` and `connects-to-is-synchronous-and-callable-from-a-class-body`: record the operator's answers to the open questions.

### Work in other RFCs

- `hub-and-stats-connect-through-connects-to` (RFC 0136, ready) waits for `connects-to-is-synchronous-and-callable-from-a-class-body`. It is the first real user of the fix, so its two classes are a good test case.
- `test-env-leaves-schema-cache-cold-for-sync-new` (RFC 0385, draft) also changes the schema warm-up in `packages/trailties/lib/trailties/active-record.ts`. Do it and `schema-cache-warm-reaches-unmerged-database-config-under-database-url` one after the other, not side by side.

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
3. **Move the stories**, one command per cluster. `<rfc>` is the numbered directory name. `tasks rehome` does not set a story's `cluster:`, so step 5 sets it to the cluster named here.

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

4. **Settle the open questions.** The operator answers each one, or defers it to the story it blocks. That story then stays in draft and carries the question.
5. **Edit the story files**, in the same PR that sets `cluster:`. Workers read the story, not this README. Make every change under "Edits to the story files", and cut the finished work listed under "Partly done already" from those stories.
6. **Set the dependencies.** The ready queue follows `deps`, not this text.

   ```bash
   tasks set-deps migration-context-rollback-ignores-the-abstract-class-connection --add connects-to-is-synchronous-and-callable-from-a-class-body
   tasks set-deps dev-reload-drops-established-connection-of-abstract-class --add connects-to-is-synchronous-and-callable-from-a-class-body
   ```

7. **Activate**: `tasks rfc-status <rfc> active`.
8. **Check each story, then mark it ready** with `tasks status-set <id> ready`, one cluster at a time:
   - Reproduce a **Reported** fault first. If it is gone, close the story as `FALSIFIED:` with the evidence. In the sweep behind this RFC, 13 of 171 stories were already fixed.
   - Give a story with no estimate an `est-loc`, and split it if it is over the 700 LOC limit.
9. **Order of work.** Past the dependencies above, this is a preference. Start with `queries-and-writes`, because those faults damage data. In `second-databases`, do `connects-to-is-synchronous…` first, since it may change the shape of the reload and rollback fixes. The other two clusters can run at any time.

`serializable-attributes-drops-module-owned-method-names` is already `ready` and keeps that status.

This is the second of the five RFCs to activate, after "A new app works as generated".

## Verification

| Measure                                                                                                                                                          | Now                                                        | Target              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- | ------------------- |
| Rows of the wrong-answer table above that match Rails                                                                                                            | 0 of 4                                                     | 4 of 4              |
| Calls under "Calls that fail with the wrong error, or with broken SQL" that match Rails                                                                          | 0 of 3                                                     | 3 of 3              |
| Stories closed by a code change whose test failed before it                                                                                                      | none yet                                                   | all of them         |
| Second-database steps (declare in a class body, migrate, roll back, reload, boot under `DATABASE_URL`) that work for an abstract class with its own `connectsTo` | the first fails; the other 4 are reported or read, not run | 5 of 5, in one test |
| Stories open                                                                                                                                                     | 27                                                         | 0                   |

## Open questions

1. **What should `new Record({ body })` do when the writer is async?** A constructor cannot wait. It can keep raising and point to `create`, or hold the value until `save`. The operator has already ruled out parking work on the record for association writers. Recommendation: apply the same rule here, keep raising, and close the story as `PERMANENT:`. Its 300 LOC then come off the total.
   Blocks: `record-constructor-cannot-run-async-attribute-writer`.
2. **May the adapter load at the first checkout?** The story asks for a synchronous `connectsTo` that loads the adapter file when the first connection is checked out. The operator ratified loading it earlier, in `resolvePoolConfig`, on 2026-10-08 (`packages/activerecord/CLAUDE.md`), so this changes a ruling. Recommendation: allow it, because checkout is already awaited.
   Blocks: `connects-to-is-synchronous-and-callable-from-a-class-body`.

## Changelog

- 2026-12-27: initial RFC
