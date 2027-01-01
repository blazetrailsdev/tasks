---
rfc: "0491-active-record-answers-what-rails-answers"
title: "Active Record answers what Rails answers"
status: active
created: 2027-01-01
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - activemodel
  - activerecord
  - activesupport
  - did-you-mean
  - ruby-compat
  - sqlite3
  - trailties
clusters:
  - records-and-queries
  - schema-and-migrations
  - configuration-and-errors
  - application-surface
related-rfcs:
  - "0296-activerecord"
  - "0469-active-record-silent-wrong-answers"
  - "0472-without-casts-app-type-checking"
  - "0486-typed-option-hashes"
priority: 6
---

# RFC 0491 — Active Record answers what Rails answers

## Summary

An app that moves from Rails to trails should get the same rows, the same saved values and the same errors. In the cases below it does not: adding 1 to 1.50 in a decimal column gives 1.51, and a relation loaded from a cache forgets its conditions when it is chained. This RFC takes 33 open stories from the Active Record package RFC. It fixes the wrong answers first, then the smaller differences an app meets in migrations, configuration and types.

## Motivation

Every story was compared with trails `main` at `00ffb1e3a4` (2027-01-01). Two words say how:

- **Ran:** the fault was reproduced by running that commit. 20 stories.
- **Read:** the code at that commit still has the shape the story describes. It was not run. 13 stories.

**Some of what I ran, and what happened:**

| Case                                                                      | Rails                       | trails                                        |
| ------------------------------------------------------------------------- | --------------------------- | --------------------------------------------- |
| `increment(:bank_balance, 1)` on `1.50`                                   | `2.50`                      | `1.51`                                        |
| `decrement!(:bank_balance, 1)` on `1.50`, read back                       | `0.5`                       | `1.5`                                         |
| `insert_all` through a serialized column whose coder loads asynchronously | the value                   | `D:undefined` stored                          |
| `exists?` with a ruby-compat `Hash`, for a row that exists                | `true`                      | `false`                                       |
| `Marshal.load(Marshal.dump(relation)).order(:id)`                         | keeps the `WHERE`           | drops it                                      |
| Sort two records                                                          | ordered by id               | `ArgumentError`                               |
| `or` with an empty `in_order_of`, before the schema loads                 | rows                        | `ArgumentError`                               |
| A proxied class given as `class_name`                                     | `ArgumentError`             | accepted                                      |
| `node-sqlite:` in a database URL                                          | an adapter the app can name | looks for `node_sqlite`, which does not exist |
| Rescue `PendingMigrationError` in an app                                  | possible                    | the class is not exported                     |

The Rails column comes from the vendored Rails 8.1.4.1 source. Rails itself was not run. The trails column was run on SQLite only.

The estimates add up to 2,205 LOC.

### Where the stories come from

All 33 were moved here, in the PR that adds this RFC, from 0296-activerecord (33). `libsql-remote-adapter-native-addon-not-worker-capable` was read at trails `a376c22157`, later the same day.

## Design

### Rules for every story

- Start with a test that fails on `main`. Port the Rails test that covers the case where there is one.
- Match the Rails 8.1.4.1 body the story cites.
- Run the tests on SQLite, PostgreSQL and MySQL when the change reaches SQL, types or schema.
- Use the canonical schema and models. Do not add a table for one test.
- For a type change, add a case to `packages/activerecord/dx-tests/` that fails without it.

Each story file ends with a "Re-checked 2027-01-01" note. It gives the current result, and corrects file paths and claims that have gone out of date.

### Order inside this RFC

No story here waits for another one, so all 33 can start. `migration-option-types-accept-what-rails-accepts` has one dependency, RFC 0486's `schema-query-and-enum-options-name-their-keys`, which landed in trails#12171.

### Work that active RFCs wait for

| Story here                                              | Ready story that waits for it                                              |
| ------------------------------------------------------- | -------------------------------------------------------------------------- |
| `activerecord-exposes-arel-to-applications`             | RFC 0136's `count-search-mentions-in-sql`                                  |
| `libsql-remote-adapter-native-addon-not-worker-capable` | RFC 0136's `website-example-cloudflare-worker-libsql-and-terraform-script` |

### `records-and-queries` (11)

Reads and writes give the rows and values Rails gives.

- `increment-on-a-decimal-column-saves-a-wrong-number`: adding 1 to 1.50 gives 2.50. Ran.
- `insert-all-and-update-all-await-an-async-coder`: bulk writes store the value, not a promise's remains. Ran.
- `active-record-methods-take-a-ruby-compat-hash`: a ruby-compat `Hash` works as conditions. Ran.
- `marshal-loaded-relation-loses-values-when-spawned`: a loaded relation keeps its `where` when chained. Ran.
- `cold-new-with-attributes-raises-in-the-test-environment`: `new User({ name })` works in the first test of a process. Ran.
- `cold-in-order-of-none-defers-the-or-compatibility-check`: `or` answers the same before and after the schema loads. Ran.
- `cmp-does-not-dispatch-compare-spelled-spaceship`: records can be sorted. Ran.
- `relation-equals-answers-synchronously-when-its-records-are-loaded`: loaded relations compare without a promise. Ran.
- `readonly-bang-on-a-record-answers-true`: `readonly!` answers true. Ran.
- `where-not-string-predicate-double-parenthesized`: `where.not` on a string writes the SQL Rails writes. Ran.
- `insert-all-builder-delegates-timestamps-and-connection`: an adapter can ask the builder for its timestamps. Ran.

### `schema-and-migrations` (8)

Migrations, dumps and database tasks do and record what Rails does.

- `sqlite3-column-name-matchers-are-the-rails-regexes`: one SQLite column matcher, as strict as Rails'. Read.
- `schema-dumper-pg-drops-invented-precision-and-scale-overrides`: `numeric(20,0)` is dumped without a scale. Read.
- `check-constraint-definition-has-validated-alias`: `validated?` works on a check constraint. Ran.
- `migration-option-types-accept-what-rails-accepts`: valid migration options compile. Ran.
- `command-recorder-change-table-bulk-arm-returns-commands`: a bulk `change_table` answers the recorded commands. Read.
- `register-task-replaces-equal-regexp-pattern`: registering a pattern twice keeps one entry. Ran.
- `ruby-compat-kernel-system-and-backtick-for-database-tasks`: structure load runs the command line Rails runs. Read.
- `test-databases-name-a-nil-database-undefined`: no worker database is named `undefined_3`. Read.

### `configuration-and-errors` (6)

Configuration is read as Rails reads it, and errors say what to do.

- `class-eqq-hand-rolled-as-fragile-source-regex`: a class given where a name belongs is always refused. Ran.
- `database-url-names-a-hyphenated-sqlite-adapter`: `node-sqlite:` works in a database URL. Ran.
- `adapter-not-found-message-says-package-not-gem`: the error tells an app to add a package, not a gem. Read.
- `ambiguous-source-reflection-error-takes-rails-arguments-and-message`: the error shows the declaration to write. Read.
- `correctable-includers-hand-roll-detailed-message`: association errors share one "did you mean". Read.
- `activerecord-connection-handling-rails-env-reads-rack-env`: Active Record reads the environment the rest of trails reads. Read.

### `application-surface` (8)

An app can reach, type and load what it needs.

- `export-migration-errors-from-package-root`: an app can rescue `PendingMigrationError`. Ran.
- `libsql-remote-adapter-native-addon-not-worker-capable`: `libsql-remote` runs where no native addon loads. Read.
- `activerecord-exposes-arel-to-applications`: an app can build an Arel node. Ran.
- `grouped-calculations-type-their-keys`: `group(...).count` has typed keys. Read.
- `log-subscriber-private-helpers-register-as-event-handlers`: a helper is not run as an event handler. Ran.
- `param-delimiter-is-a-static-field-not-the-class-attribute`: `paramDelimiter` can be overridden and still assigned. Ran.
- `encryption-config-imports-node-zlib-at-load`: `Base` loads without Node's `zlib`. Read.
- `destroy-association-async-job-resolves-without-model-side-imports`: `dependent: "destroyAsync"` works without an import in the model. Read.

## Non-goals

- **`model-is-an-includable-concern` (RFC 0295):** RFC 0394's `scaffold-includes-active-model-as-any-concern` waits for it. It needs `base-includes-api-not-extends-model` and `model-test-extenders-include-model` first, and the second converts about 460 test classes over several PRs. That is too much work for the one 30 LOC story it frees.
- **Leases, `loadAsync` and the schema-load lock:** these stories need a decision about overlapping async work. They stay in 0296-activerecord.
- **Speed:** `scope-call-on-a-relation-costs-55-microseconds` stays there too.
- **Receipts that only need converging:** no app sees a difference.
- **Option types that name no keys:** RFC 0486. This RFC widens types that reject valid calls.

## Alternatives considered

- **Reopen RFC 0469**, which fixed the last set of silent wrong answers: a closed RFC cannot be reopened with the tasks CLI, and about half of these stories are not silent.
- **Only the wrong values:** that would be about ten stories. The rest are small, and share files with them.

## Rollout

1. **Merge.** The finalizer assigns the number, and `tasks ingest` moves the 33 rows.
2. **Activate:** `tasks rfc-status <rfc> active`.
3. **Mark stories ready,** one cluster at a time: `tasks status-set <id> ready --from draft`.
4. **Phase 1**, the stories that active RFCs wait for. Do these before anything else:
   - `activerecord-exposes-arel-to-applications`
   - `libsql-remote-adapter-native-addon-not-worker-capable`
5. **Phase 2**, the stories that save or answer wrong data without an error:
   - `increment-on-a-decimal-column-saves-a-wrong-number`
   - `marshal-loaded-relation-loses-values-when-spawned`
   - `active-record-methods-take-a-ruby-compat-hash`
   - `insert-all-and-update-all-await-an-async-coder`
6. **Phase 3**, the other 27 stories under "Design", in any order.

The phases are a preference. Only `deps` holds a story back.

### Stories closed by the same check

These stay in their package RFCs, and are closed:

- `mysql2-new-client-error-args-match-rails`: done in trails#12142.
- `connected-to-stack-key-is-the-rails-symbol-name`: done in trails#11142.
- `connection-pool-release-alias`: done in trails#11989.
- `insert-all-builder-delegates-timestamp-readers`: the same work as `insert-all-builder-delegates-timestamps-and-connection`, which is in this RFC. It was closed already.

## Verification

| Measure                                                                         | Now      | Target   |
| ------------------------------------------------------------------------------- | -------- | -------- |
| Rows of the table under "Motivation" with the right answer, each held by a test | 0 of 10  | 10 of 10 |
| Stories closed by a code change whose test failed before it                     | none yet | all      |
| Stories open                                                                    | 33       | 0        |

## Open questions

None.

## Changelog

- 2027-01-01: initial RFC
