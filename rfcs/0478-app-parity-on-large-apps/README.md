---
rfc: "0478-app-parity-on-large-apps"
title: "App parity gives right answers on a large app"
status: closed
created: 2026-12-30
updated: 2027-01-02
owner: "@deanmarano"
packages:
  - app-parity
  - parity
  - actionpack
  - activerecord
  - activemodel
  - activerecord-cli
  - scripts
  - "discard"
clusters:
  - app-tooling
  - rails-version
  - readiness
  - gems
  - extraction
  - scaffold
  - models-dump
priority: 5
---

# RFC 0478 — App parity gives right answers on a large app

## Summary

`trails-parity` was built against small apps. An audit ran it on a large Rails app it had
never seen. It did not crash, and what it extracts is right: macros, filters, actions,
routes and tests agree with separate counts almost item for item. What it says **about**
them is not good enough yet: readiness, the gem order, the scaffold, and what it leaves
out in silence. This RFC fixes those, and settles how app parity treats the app's Rails
version. It also covers `ar models:dump`, the other way to start a port, which was run on
the schema of the same app.

## Motivation

Each defect has an invented reproduction in its story.

- **Readiness was wrong where it spoke, and silent where it mattered.** The only API it
  called unported is ported. It does not read engines, even configured ones, and it knows
  no column of an app with `structure.sql`. The calls it could not judge outnumbered the
  ones it could.
- **`plan gems` ranks what nobody will port.** Sorbet comes first, and unrelated gems get
  call sites from its signatures.
- **`scaffold` writes files that parse and do not compile.** Every Pundit policy with a
  `Scope` gets two imports of one name, and scores as ported, while the form the
  `@blazetrails/pundit` README teaches scores as missing its scope. Classes that trails
  ports are declared `any` under a comment that says they have no port.
- **Parts of an app are in no total.** A class with no method, a `.rake` file and a
  skipped method name are not mentioned, so 100% does not mean that the port is complete.
- **The Rails version hardly shows.** An app on Rails 7.1 is compared with Rails 8.1, and
  one gem's drift note says so.

- **`ar models:dump` gives a working start with the wrong names and half the
  associations.** Every class it wrote loads, and every association joins. But the names
  are snake_case, `hasOne`, `optional`, join tables and polymorphic columns are lost, and
  an acronym of the app is not known. The `db/schema.ts` it reads did not parse, because
  of one kind of default.

## Design

### Rails version

trails ports one Rails version, the latest, and moves with it. **App parity expects the
app to be on that version.** An app that is behind upgrades Rails in Ruby first, with its
own tests to check it, and is ported after that.

- **Why in this order.** A Rails upgrade and a port each change behaviour. Done together,
  a failure can come from either. Rails has an upgrade guide, deprecation warnings and
  `load_defaults` for the first step, and trails has nothing to add to them.
- **What "on that version" means.** The same major and minor in `Gemfile.lock`, and
  `config.load_defaults` at that version. The second matters as much: Rails 8.1 with 7.1
  defaults behaves like 7.1.
- **What the tool does.** It says so in one line at the top of every report, whether the
  version, the defaults or both are behind, and goes on. It does not stop: a team has to
  be able to see the size of a port before it pays for the upgrade. The exit code does not
  change.
- **An app ahead of trails** is told that this release of trails does not port its Rails
  version yet. Closing that gap is trails' work, by the usual bump of `vendor/rails`.
- **Which trails for which Rails.** The manifest that a release ships is built for the
  version that release ports, so installing the latest `@blazetrails/app-parity` always
  compares with the latest Rails that trails has.
- **Gems follow the same rule.** A package ports one version of its gem, so a drifted gem
  is an upgrade to make first.
- **Old migrations are not a gap.** `ActiveRecord::Migration[7.1]` keeps its version in
  the port, where trails has Rails' own `Migration::Compatibility`.

### Sorbet

Sorbet and its tools (`sorbet-runtime`, `tapioca`, `spoom` and so on) are a non-goal:
TypeScript has native types. App parity must know Sorbet well enough to look past it.
Signatures are skipped, `T.must(x)` is read as `x`, its gems are `not-needed`, and
`T::Struct` and `T::Enum` are scaffolded as plain TypeScript. No trails package gets a
Sorbet name.

### Starting from the database

`trails-parity scaffold` starts from the Rails models, and `ar models:dump` from the
schema. For a Rails app the first is better: its models declare names, options and
callbacks that no schema has. The second is for a database without a Rails app, and its
output should look the same as what the first writes.

- What a constraint states becomes code: a foreign key is an association, a unique index
  on it makes a `hasOne`, a nullable one is `optional`, and a table with no primary key
  and two foreign keys is a `hasAndBelongsToMany`.
- What only the name of a column suggests is a guess, made by default and counted in
  the header: an `x_id` with no foreign key, a join table without foreign keys, and an
  `x_type` and `x_id` pair.
- `db/schema.ts` has to be TypeScript in every case, since nothing else works without it.

### Nothing is left out in silence

A file or method that the tool does not judge is counted somewhere the user can see.
Whether it belongs in the score is a separate question. These stories change the score:
`app-parity-reports-the-rails-version-gap`, which stops counting the
`new_framework_defaults_*.rb` initializers, `class-without-methods-is-an-item`,
`init-keeps-the-schema-level-for-structure-sql`, `app-parity-skips-sorbet-annotations`,
`parity-scores-classes-held-in-static-members`,
`routes-level-reads-gem-blocks-and-skips-constants`,
`app-parity-counts-duplicate-example-titles`, `app-parity-reads-rake-tasks`,
`jobs-and-other-levels-take-macros`, `app-parity-reads-macros-on-the-included-base` and
`gem-map-covers-sorbet-dev-tools-and-stdlib`. The PR of each states the change on
writebook, and moves its floors only where the count of items changed.

### Work that other RFCs own

- **`structure.sql`:** `app-migration-schema-structure-sql` (RFC 0394) writes the parser.
  `readiness-takes-columns-from-structure-sql` uses it. This PR drops that story's
  dependency on `app-migration-schema-level`, which is blocked on an unrelated clean-up;
  the level it needed shipped in trails#11904.
- **The user guide:** `app-parity-guide` (RFC 0394). It gets the Rails version policy as a
  criterion in this PR.
- **The type of `opclass`:** a dumped trigram index loads and does not type-check, because
  `AddIndexOptions.opclass` takes only a record.
  `migration-option-types-accept-what-rails-accepts` (RFC "Active Record answers what Rails answers") owns it.
- **`init` and `structure.sql`:** `init-keeps-the-schema-level-for-structure-sql` replaces
  a story that RFC 0263 closed as `FALSIFIED`. The story says what changed.

## Non-goals

- **Sorbet support:** no port of `sorbet-runtime`, no runtime type checks, and no
  translation of signatures into TypeScript parameter types.
- **Older Rails versions:** no manifest per Rails version, and no mode that compares with
  the app's own version.
- **Upgrade advice:** the tool names the gap. What to change is in the Rails upgrade
  guide.
- **More from a `structure.sql`:** functions, triggers and storage parameters are not in
  `db/schema.ts`, as they are not in Rails' `schema.rb`.
- **`ar models:dump` on SQL files:** it reads `db/schema.ts` only. A database is the way
  from SQL to that file.
- **Porting more gems:** `plan gems` ranks them for an app. Each port is a decision of its
  own.
- **Booting the app:** extraction stays static.

## Risks

- **Scores move.** Counting more items lowers the percentage of a port that did not
  change. `--write-floors` never lowers a floor, so each PR that adds items says in its
  release note that an app may have to lower its floors by hand.
- **`scaffold.ts` and `app-compare.ts` are shared.** Most stories touch one of the two.
  The dependencies order the ones that edit the same function; the others rebase.

## Alternatives considered

- **A manifest for each Rails version:** it would let an app on 7.1 be compared with 7.1.
  But trails has only the 8.1 behaviour, so the report would be about a port that nobody
  can run.
- **Refuse to run on another version:** clear, but it takes the estimate away from the
  teams that need it to decide on the upgrade.
- **Report the version gap as a lower score:** the score says how much is ported. An
  upgrade is not a port.
- **Add these stories to RFC 0394:** its remaining stories are about adopters and
  ratchets. This is a separate goal with its own check.

## Rollout

1. **The fixture and the version policy:** `app-parity-fixture-with-large-app-idioms`,
   `app-parity-reports-the-rails-version-gap`,
   `app-parity-lists-gem-upgrades-before-the-port`
2. **Answers that are wrong today:** `readiness-credits-delegated-config-accessors`,
   `app-parity-skips-sorbet-annotations`, `gem-map-covers-sorbet-dev-tools-and-stdlib`,
   `parity-scores-classes-held-in-static-members`,
   `scaffold-writes-policy-scopes-as-static-members`,
   `scaffold-imports-every-constant-trails-ports`,
   `init-keeps-the-schema-level-for-structure-sql`
3. **Coverage of readiness:** `readiness-reads-configured-paths-and-engines`,
   `readiness-takes-columns-from-structure-sql`, `readiness-resolves-calls-to-ported-gems`
4. **Speed and output:** `readiness-and-plan-look-names-up-once`,
   `parity-output-stays-readable-on-a-large-app`
5. **Extraction:** `class-without-methods-is-an-item`,
   `routes-level-reads-gem-blocks-and-skips-constants`,
   `app-parity-counts-duplicate-example-titles`, `app-parity-names-what-it-does-not-read`,
   `app-parity-reads-rake-tasks`, `jobs-and-other-levels-take-macros`,
   `app-parity-reads-macros-on-the-included-base`,
   `database-yml-notes-only-what-is-undecided`
6. **The rest of the scaffold, and `plan`:** `scaffold-overrides-an-inherited-property`,
   `scaffold-writes-sorbet-data-classes-as-typescript`,
   `plan-names-the-links-that-tie-a-large-step`
7. **`ar models:dump`**, which depends on nothing above:
   `schema-dump-writes-infinity-as-typescript` and
   `models-dump-names-associations-in-camel-case` first, then
   `models-dump-reads-cardinality-and-null`,
   `models-dump-reads-join-tables-and-polymorphic-pairs`,
   `models-dump-writes-one-file-per-model`,
   `models-dump-output-is-stable-and-explains-gaps`,
   `models-dump-uses-the-apps-inflections`, and last
   `models-dump-infers-associations-without-foreign-keys`

## Verification

- `scaffold` on the fixture app, its Sorbet struct and enum included, writes files that
  all type-check, and the list of known errors in its test is empty.
- The fixture's readiness report names no API that trails ports, and no Sorbet name.
- Every file of the fixture that `app-parity-names-what-it-does-not-read` considers
  (`.rb`, `.rake`, and the YAML of `config/` and `config/locales/`) is in a level or in
  the `unread` list.
- An app on an older Rails, or with older `load_defaults`, is told so in the first line of
  every report.
- On a generated app, a warm `--readiness` and `plan` take no more than five times as long
  for four times the code.
- `ar db:schema:dump` on a database with infinite defaults writes a file that type-checks
  and loads. With a trigram index too, it type-checks once
  `migration-option-types-accept-what-rails-accepts` (RFC "Active Record answers what Rails answers") ships.
- `ar models:dump` of the cluster's own test schema, a `db/schema.ts` that
  `models-dump-reads-join-tables-and-polymorphic-pairs` completes, gives exactly the
  associations written down beside it, in camelCase. The app fixture is not used for this.
- The operator repeats the audit: no false unported API, and no Sorbet gem in `plan gems`.

## Open questions

1. **Warn or stop on a version gap?** The operator settled that app parity expects the
   latest Rails (2026-12-30). What it does on another version is open. Recommendation:
   warn, as designed above, because a team needs the estimate to decide on the upgrade.
   Only `app-parity-reports-the-rails-version-gap` changes if the answer is to stop.
   Settle before this RFC goes `active`.

## Stories

34 stories, about 3,210 LOC.

| Story                                                  | Est. LOC | Deps                                                                                       |
| ------------------------------------------------------ | -------- | ------------------------------------------------------------------------------------------ |
| `app-parity-fixture-with-large-app-idioms`             | 250      | none                                                                                       |
| `app-parity-reports-the-rails-version-gap`             | 140      | none                                                                                       |
| `app-parity-lists-gem-upgrades-before-the-port`        | 70       | `app-parity-reports-the-rails-version-gap`                                                 |
| `readiness-credits-delegated-config-accessors`         | 60       | none                                                                                       |
| `readiness-reads-configured-paths-and-engines`         | 140      | none                                                                                       |
| `readiness-takes-columns-from-structure-sql`           | 60       | `app-migration-schema-structure-sql`                                                       |
| `app-parity-skips-sorbet-annotations`                  | 130      | `app-parity-fixture-with-large-app-idioms`                                                 |
| `readiness-resolves-calls-to-ported-gems`              | 80       | none                                                                                       |
| `readiness-and-plan-look-names-up-once`                | 70       | `app-parity-fixture-with-large-app-idioms`                                                 |
| `gem-map-covers-sorbet-dev-tools-and-stdlib`           | 60       | none                                                                                       |
| `parity-output-stays-readable-on-a-large-app`          | 90       | `app-parity-fixture-with-large-app-idioms`                                                 |
| `init-keeps-the-schema-level-for-structure-sql`        | 90       | none                                                                                       |
| `class-without-methods-is-an-item`                     | 110      | none                                                                                       |
| `routes-level-reads-gem-blocks-and-skips-constants`    | 110      | none                                                                                       |
| `app-parity-counts-duplicate-example-titles`           | 40       | none                                                                                       |
| `app-parity-names-what-it-does-not-read`               | 90       | none                                                                                       |
| `app-parity-reads-rake-tasks`                          | 110      | `app-parity-names-what-it-does-not-read`, `readiness-reads-configured-paths-and-engines`   |
| `jobs-and-other-levels-take-macros`                    | 90       | `class-without-methods-is-an-item`                                                         |
| `app-parity-reads-macros-on-the-included-base`         | 30       | none                                                                                       |
| `database-yml-notes-only-what-is-undecided`            | 20       | none                                                                                       |
| `scaffold-imports-every-constant-trails-ports`         | 350      | `app-parity-fixture-with-large-app-idioms`                                                 |
| `parity-scores-classes-held-in-static-members`         | 50       | none                                                                                       |
| `scaffold-writes-policy-scopes-as-static-members`      | 110      | `parity-scores-classes-held-in-static-members`, `app-parity-fixture-with-large-app-idioms` |
| `scaffold-overrides-an-inherited-property`             | 70       | `scaffold-imports-every-constant-trails-ports`, `app-parity-fixture-with-large-app-idioms` |
| `scaffold-writes-sorbet-data-classes-as-typescript`    | 120      | `app-parity-skips-sorbet-annotations`, `app-parity-fixture-with-large-app-idioms`          |
| `plan-names-the-links-that-tie-a-large-step`           | 90       | none                                                                                       |
| `schema-dump-writes-infinity-as-typescript`            | 60       | none                                                                                       |
| `models-dump-names-associations-in-camel-case`         | 40       | none                                                                                       |
| `models-dump-reads-cardinality-and-null`               | 70       | `models-dump-names-associations-in-camel-case`                                             |
| `models-dump-reads-join-tables-and-polymorphic-pairs`  | 130      | `models-dump-reads-cardinality-and-null`                                                   |
| `models-dump-infers-associations-without-foreign-keys` | 70       | `models-dump-reads-join-tables-and-polymorphic-pairs`                                      |
| `models-dump-writes-one-file-per-model`                | 110      | `models-dump-names-associations-in-camel-case`                                             |
| `models-dump-output-is-stable-and-explains-gaps`       | 50       | none                                                                                       |
| `models-dump-uses-the-apps-inflections`                | 50       | none                                                                                       |

## Changelog

- 2026-12-30: initial RFC
- 2026-12-30: review, on versions, Sorbet data classes and unread files
- 2026-12-30: add the `models-dump` cluster
