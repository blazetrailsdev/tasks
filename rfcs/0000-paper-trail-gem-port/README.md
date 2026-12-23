---
rfc: "0000-paper-trail-gem-port"
title: "@blazetrails/paper-trail: port paper_trail 17.0.1 (versioned Active Record models), with request state on IsolatedExecutionState instead of request_store"
status: draft
created: 2026-12-23
updated: 2026-12-23
owner: "@deanmarano"
packages:
  - paper-trail
clusters:
  - paper-trail-setup
  - paper-trail-core
  - paper-trail-rails
  - paper-trail-generators
  - paper-trail-specs
  - paper-trail-close
related-rfcs:
  - "0348-ruby-compat"
  - "0389-devise-security-gem-port"
  - "0407-flipper-gem-port"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number. -->

# RFC — `@blazetrails/paper-trail`: port paper_trail

## Summary

Port `paper_trail` 17.0.1
(`https://github.com/paper-trail-gem/paper_trail`, tag `v17.0.1`, commit
`eda55aff66fe78d217a5ba07c40135da4ab33d4c`, MIT) to a new published package,
`@blazetrails/paper-trail`. A model that calls `hasPaperTrail` gets a row in
`versions` for each create, update, destroy and touch, with who did it
(`whodunnit`), what changed, and a way back to an earlier state (`reify`).

The gem's other runtime dependency, `request_store`, is **not** ported (operator
decision, 2026-12-23). paper_trail uses it in one method, and that method is
mapped onto `IsolatedExecutionState`, which trails already has (§ Design 3).

The smallest useful slice, a model that records versions with the right
`whodunnit` under concurrent requests, is 16 of the 34 stories (§ Rollout).

## Motivation

A trails app has no audit trail today. paper_trail is the usual answer in Rails:
157 million downloads on RubyGems, and a release two days before this RFC
(17.0.1, 2026-12-21).

Measured on the pinned commit:

| tree                        | size                           | notes                                             |
| --------------------------- | ------------------------------ | ------------------------------------------------- |
| `lib/**/*.rb`               | 3,443 lines (about 1,950 code) | the rest is comments and blanks                   |
| `lib/generators/**`         | 2 generators, 4 templates      | `install`, `update_item_subtype`                  |
| `spec/**` run on SQLite     | 450 examples, 0 failures       | Rails 8.1.4.1, ruby 3.3.11                        |
| `spec/**` run on PostgreSQL | 521 examples, 0 failures       | 71 more: json / jsonb columns, arrays, encryption |
| `spec/dummy_app/**`         | 67 model files, 1 migration    | upstream's own tables                             |

MySQL was not run: the `mysql2` gem would not build on the machine used. Upstream's CI
runs it on MySQL 8.0. trails' third lane is MariaDB, which upstream does not test, so a
spec that fails only there is a finding to file, not a reason to change the port.

**Prior art.** A search of `rfcs/` and `archive/` for `paper_trail`,
`paper-trail`, `request_store` and `RequestStore` finds nothing. Neither gem is
in trails' `vendor/sources.ts`.

## Design

trails citations are at `86f4b799f8` (trails `main` on 2026-12-23). Gem citations
use the path the source will have once vendored, `vendor/paper-trail/v17.0.1/`.

### 1. Vendor anchor, package and enrollment

A `paper-trail` entry in `vendor/sources.ts`: `ref: "v17.0.1"`,
`libPath: "lib/paper_trail"`, `libEntryFile: "lib/paper_trail.rb"`,
`extraLibPaths: ["lib/./generators"]`, `testPath: "spec"`. The Ruby namespace
`PaperTrail` is kept.

The package depends on `activerecord`, `activesupport` and `ruby-compat`.
`actionpack`, `trailties` and `vitest` are optional peers, imported only by the
controller, trailtie, generator and test-helper files, so a script that uses
Active Record alone does not load them.

It joins the SQL lanes (`SUITES` in `scripts/ci/sql-lanes.mjs`), so its tests run
on SQLite, PostgreSQL and MariaDB.

### 2. Names, option keys and what is async

- Option keys are camelCase (`hasPaperTrail({ on: ["update"], versions: {
className: "PostVersion" } })`); column names stay as the database has them
  (`item_type`, `object_changes`).
- `paper_trail` on a class and on a record takes no arguments, so it is a getter:
  `Widget.paperTrail`, `widget.paperTrail`. `PaperTrail.request(options, &block)`
  takes arguments, so it is a method: `PaperTrail.request().whodunnit = "x"`.
- **A Symbol in `meta` names a method; a String is a literal**
  (`lib/paper_trail/events/base.rb:218-229`). By trails' Symbol rule the port
  writes `meta: { question: ":articleQuestion", source: "import" }`.
- Every method that reaches the database answers a promise: `next`, `previous`,
  `index`, `reify`, `changeset`, `paperTrailOriginator`, `enforceVersionLimitBang`
  on a version; `nextVersion`, `previousVersion`, `versionAt`, `versionsBetween`,
  `originator`, `recordCreate` / `recordUpdate` / `recordDestroy`,
  `saveWithVersion`, `updateColumns` on a record; `cleanVersionsBang` on the
  module. `reify` queries because it looks the live item up
  (`lib/paper_trail/reifier.rb:74-79`).
- **A callable the app supplies is awaited**: `if`, `unless`, `meta` values, the
  conditions in `only` / `ignore`, and a callable `whodunnit`. An unawaited promise
  is truthy, so `if: async (record) => false` would record a version it was told
  not to. The recording path is already async, so this costs nothing.
- `hasPaperTrail` resolves the version class while the model's class body runs
  (`lib/paper_trail/model_config.rb:134-138`). A custom version class must
  therefore be imported by the model file that names it.

### 3. `request_store` is mapped, not ported

`request_store` 1.7.0 is a hash in `Thread.current`, plus a Rack middleware and a
railtie that empty it when a request ends. paper_trail touches it in one place
(`lib/paper_trail/request.rb:129-133`):

```ruby
def store
  RequestStore.store[:paper_trail] ||= { enabled: true }
end
```

One gem spec also clears it by hand (`spec/controllers/widgets_controller_spec.rb`).

**The mapping.** `Request.store` keeps its Rails name and default, and reads the
`paper_trail` key of `IsolatedExecutionState`
(`packages/activesupport/lib/isolated-execution-state.ts`):

```ts
/** @missingRailsCall store — PERMANENT */
store(): Record<string, unknown> {
  if (!IsolatedExecutionState.isKey("paper_trail")) {
    IsolatedExecutionState.set("paper_trail", { enabled: true });
  }
  return IsolatedExecutionState.get("paper_trail")!;
}
```

**Two overlapping requests.** The Node handler runs each on its own pool `Thread`
(`packages/rackup/test/handler/node.test.ts`, "gives concurrent requests a pool
thread each"), and the state is keyed by `Thread`, so each has its own store.

**Nothing leaks into the next request.** The pool has five threads and reuses
them. On release it clears a thread's own locals but not its
`IsolatedExecutionState` (probed). So without a cleanup step the next request on
that thread would record the last user's name. The trailtie registers one:

```ts
app.executor.toComplete(() => IsolatedExecutionState.delete("paper_trail"));
```

This is request_store's own railtie and middleware in one line. The same seam
already clears `CurrentAttributes`
(`packages/trailties/lib/trailties/active-support.ts:125`). It covers jobs too,
because each job runs inside `app.reloader.wrap`
(`packages/trailties/lib/trailties/active-job.ts:131`), which ends in the executor.
A job performed inline inside a request shares that request's store, and the
nested run does not clear it.

**Two overlapping `request(...)` blocks in one request.** Ruby's `Request.with`
(`lib/paper_trail/request.rb:80-88`) changes the store, yields, and puts it back.
In Ruby two blocks on one thread cannot overlap. In trails they can:

```ts
await Promise.all([
  PaperTrail.request({ whodunnit: "a" }, () => first.save()),
  PaperTrail.request({ whodunnit: "b" }, () => second.save()),
]);
```

So the body runs in `IsolatedExecutionState.fork("paper_trail", …)`, which gives
each block its own copy. This is the ratified repo-wide rule for such blocks
(trails `docs/porting/promises.md` § "A thread-local block stack forks per async
block"), with precedents in `packages/activerecord/lib/no-touching.ts:42` and
`suppressor.ts:18`.

**`fork`'s copy is not deep enough on its own.** It copies the value with
`rbObjDup`, which is shallow, so a change to a nested `controllerInfo` inside the
block reached the caller (probed). Ruby restores a `deep_dup` afterwards, so there
the caller never sees the change. The port's first step inside the fork is
therefore `set(toH())`, a deep copy made with the gem's own helpers. Options passed
to the block are merged after that, so they are used as given.

**How the deviation is recorded.** Every receipt is a JSDoc tag with no prose:

| where           | tag                                   | why                                                                                             |
| --------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `Request.store` | `@missingRailsCall store — PERMANENT` | the body never calls `RequestStore.store`, which `pnpm parity:api:calls` reports as missing     |
| `Request.with`  | `@inventedArm fork — PERMANENT`       | the body makes a call Ruby's does not; `pnpm parity:api:arms:throws` reds if the tag goes stale |

`parity:api:calls` fails on a missing call unless it is converged, receipted or
baselined. This package adds no baseline row (trails `docs/parity-gates.md` § "A
ported method body"). The ruling itself goes in `packages/paper-trail/CLAUDE.md`.

**What this costs.** An app that calls `RequestStore` itself has nothing to import
in trails and moves to `CurrentAttributes`. If demand appears, a thin
`request_store` wrapper over the same state can be added later without changing
paper_trail. `lograge` also uses `request_store`, for two entries; it is not ported
and is out of scope here.

An app that runs without the trailtie also runs without the cleanup hook, as a
Rack app does in Ruby if it leaves out request_store's middleware. The README says
to wrap requests in an executor or delete the key at the end of each one.

### 4. Models, events and restoring

- `PaperTrail::Version` is a concrete model that includes `VersionConcern`
  (`lib/paper_trail/version_concern.rb`). Apps can include the concern in their own
  class. Associations, scopes and `where_object*` come from the concern.
- `ModelConfig` (`lib/paper_trail/model_config.rb`) registers `after_create`,
  `before_destroy` / `after_destroy`, `before_save`, `after_update`,
  `after_touch` and `after_rollback`. All exist
  (`packages/activerecord/lib/callbacks.ts`, `transactions.ts:206`), and each may
  answer a promise.
- `Events::*` build the row. They read `savedChangeToAttribute`,
  `attributeBeforeLastSave` and `attributeInDatabase`
  (`packages/activerecord/lib/attribute-methods/dirty.ts:32,39,62`).
- `item_subtype` holds the STI class where the column exists
  (`lib/paper_trail/events/base.rb:178-184`), and `Reifier` picks the class with it
  (`lib/paper_trail/reifier.rb:133-147`) through `stiClassFor`
  (`packages/activerecord/lib/base.ts:639`).
- `versions` is an association `hasPaperTrail` creates, so the model type
  generator does not see it. The package exports an interface for a model to
  extend, as devise's `DeviseModel` does.

### 5. Serializers and rows written by Ruby

- YAML is the default (`lib/paper_trail/serializers/yaml.rb`), JSON the option.
  Loading is safe: only the classes in `yamlColumnPermittedClasses` are allowed,
  unless `useYamlUnsafeLoad` is on (`packages/activerecord/lib/active-record.ts:463,479`).
- Ruby's Psych is ported (`packages/ruby-compat/lib/psych.ts`). Ruby YAML holding a
  `TimeWithZone`, `TimeZone`, `BigDecimal`, `Date`, null and quoted strings loads
  and dumps back byte for byte (probed). So a trails app can read the `versions`
  table a Rails app wrote.
- **Two ruby-compat bugs break this for ordinary columns.** Both were reproduced on
  real records, and both are filed in `0348-ruby-compat`:
  - `psych-dumps-a-whole-valued-float-as-a-number-object`: a `float` column holding
    `1` is written as an empty object, and the value is lost.
  - `respond-to-on-a-delegate-class-instance-raises-from-temporal-tag`: dumping or
    loading any `time` column raises.
- The PostgreSQL array serializer (`lib/paper_trail/type_serializers/`) sits on
  `OID.Array` (`packages/activerecord/lib/connection-adapters/postgresql/oid/array.ts:21`).
  Enums and encrypted attributes go through the attribute's own type.

### 6. Queries

`where_object`, `where_object_changes`, `_from`, `_to` and
`where_attribute_changes` each switch on the column type
(`lib/paper_trail/queries/versions/*.rb`):

| column  | `where_object` | `where_object_changes`         | `_from`, `_to`; `where_attribute_changes` |
| ------- | -------------- | ------------------------------ | ----------------------------------------- |
| `jsonb` | `@>`           | `@>`                           | `->>` with `ILIKE`; `->`                  |
| `json`  | `->>`          | `->>` with `ILIKE`             | `->>` with `ILIKE`; `->`                  |
| `text`  | `LIKE`         | raises `UnsupportedColumnType` | raises `UnsupportedColumnType`            |

Upstream runs the json arms on PostgreSQL only, and so does the port. The SQL is
ported as it is, and no MySQL json arm is added.

### 7. Controllers, trailtie and generators

- `PaperTrail::Rails::Controller` is included into `ActionController::Base` from
  `onLoad("action_controller")`, as `packages/devise-security/lib/trails.ts:23`
  does. `userForPaperTrail` and `infoForPaperTrail` may be async (a session or user
  lookup often is), so the `set…` actions await them.
- `PaperTrail.deprecator` is registered with `app.deprecators`
  (precedent: `packages/actioncable/lib/engine.ts:41`).
- **`compatibility.rb` is ported.** `Gem.Version` and `Gem.Requirement` exist
  (`packages/ruby-compat/lib/gem/version.ts:19`, `requirement.ts:28`). It asks which
  Active Record it runs on, so it reads the mirrored version,
  `Trails.RAILS_VERSION`, by the ruling in trails `packages/trailties/CLAUDE.md`
  § "A ported gem's Rails-version probe reads the mirrored version".
- The generators are `paper-trail:install` (`--with-changes`, `--uuid`) and
  `paper-trail:update-item-subtype`. Templates are `.ts.tt` files, as
  `packages/devise/lib/generators/active-record/devise-generator.ts` has them.

### 8. Tests

- **Dummy app.** trails' canonical-tables rule covers activerecord's own tests. A
  ported gem uses its upstream dummy app: the same tables, columns and models, built
  by running its migration (precedent: `packages/devise-security/test/dummy`).
- **Names.** Upstream names are kept. Tests with no upstream counterpart go in
  `*.trails.test.ts` files.
- **Test helpers.** trails has no RSpec or Cucumber, so neither helper file can be
  ported as it stands. The behaviour is still needed: the gem's own specs turn
  versioning on with it, and so do apps. Proposal (Open question 1): port
  `frameworks/rspec.rb` and `frameworks/rspec/helpers.rb` as a Vitest entry,
  `@blazetrails/paper-trail/vitest`, and record `frameworks/cucumber.rb` as a
  `PERMANENT` unported file.
- **Two memory specs are skipped.** `spec/models/widget_spec.rb:701,734` measure
  allocated kilobytes with `memory_profiler`. Node reports no such count (trails
  `docs/porting/runtime-facts.md`, "Allocated-object count"), so both are
  `PERMANENT-SKIP`.

**Tests this RFC requires**, all TypeScript-only:

1. Two overlapping requests with different users each record their own `whodunnit`,
   through the real Node handler. Two requests started with `Promise.all` on one
   `Thread` share state and would prove nothing.
2. Two overlapping `request(...)` blocks in one request do too.
3. Nothing reaches the next request on the same thread, or the next job, including
   after a request that raised.

## Non-goals

- **`request_store`:** not a package (operator, 2026-12-23; § Design 3).
- **`lograge`:** a separate gem that also uses `request_store`.
- **Cucumber helpers:** `frameworks/cucumber.rb`; trails has no Cucumber.
- **`paper_trail-association_tracking`:** a separate gem; paper_trail's README
  points to it for restoring associations.
- **json queries on MySQL and MariaDB:** upstream has none.
- **Older Rails arms:** branches guarded by an Active Record version below 7.1,
  such as those in `serializers/yaml.rb`, are kept only where trails can take them.

## Alternatives considered

- **Port `request_store` as its own package.** Rejected by the operator. It would
  add a published package, a middleware and a trailtie to hold one hash, when
  trails already has per-request state with a cleanup seam.
- **Plain `Thread.current()` locals.** The closest to what the gem does, and the
  Node pool already clears them. Rejected: they have no `fork`, so overlapping
  `request(...)` blocks would mix users.
- **A `CurrentAttributes` subclass.** It clears itself, and it is where an app's own
  request state belongs. Rejected for the port: it fixes a list of attributes, while
  the store takes `enabled_for_<Model>` keys; its reset would replace the gem's
  `set` / `merge` / `to_h`; and it too would need the fork.
- **`JSON` as the default serializer.** Safer and simpler, but not what the gem
  does. See Open question 2.

## Rollout

34 stories, about 14,500 lines with tests. The first phase is 16 of them, about 6,000
lines, and is mostly one chain: the longest run of dependent stories is 14.

1. **Smallest useful slice.** A model with `hasPaperTrail` records versions with the
   right `whodunnit`, and `reify` works:
   1. Setup: `paper-trail-vendor-source`, `paper-trail-package-setup`,
      `paper-trail-dummy-schema`
   2. Core: `paper-trail-config-and-request-store`,
      `paper-trail-serializers`, `paper-trail-attribute-serializers`,
      `paper-trail-version-model`, `paper-trail-model-config`, `paper-trail-events`,
      `paper-trail-reifier`, `paper-trail-record-trail`, `paper-trail-vitest-helpers`,
      `paper-trail-dummy-models-core`
   3. Rails: `paper-trail-trailtie-and-request-cleanup`,
      `paper-trail-controller-integration`,
      `paper-trail-overlapping-requests-acceptance`
2. **Queries and upkeep:** `paper-trail-where-object-queries`,
   `paper-trail-cleaner-and-version-limit`
3. **Generators:** `paper-trail-install-generator`,
   `paper-trail-update-item-subtype-generator`
4. **Upstream specs:** `paper-trail-dummy-models-rest`, `paper-trail-text-query-specs`, `paper-trail-json-column-specs`,
   `paper-trail-widget-specs-recording`, `paper-trail-widget-specs-reify-and-navigation`,
   `paper-trail-article-book-and-document-specs`,
   `paper-trail-person-and-translation-specs`, `paper-trail-sti-and-item-subtype-specs`,
   `paper-trail-on-option-and-event-specs`, `paper-trail-small-model-specs`,
   `paper-trail-request-and-entry-specs`,
   `paper-trail-config-and-serializer-specs`
5. **Close:** `paper-trail-reads-rows-written-by-ruby`, `paper-trail-parity-closeout`

The two `0348-ruby-compat` stories come first: `paper-trail-serializers`, and so the
first phase, depends on both. That RFC is a backlog whose stories never enter the ready
queue, so they have to be spawned by hand. Phases 2 to 4 can run side by side.

## Verification

- `pnpm parity:api --package paper-trail` at 100%, with only the permanent rows named
  in § Non-goals, and no baseline rows.
- `parity:test` matches every upstream spec except the two memory specs. Upstream runs
  450 examples on SQLite and 521 on PostgreSQL.
- The three tests in § Design 8 pass, and tests 1 and 3 fail if the store is a
  module-level variable or the `toComplete` hook is removed.
- A `versions` table written by the Ruby gem reads and reifies the same in trails.

## Open questions

Each has a recommendation the stories already follow. A different answer changes only the
stories named.

1. **RSpec and Cucumber helpers.** Options: (a) port the RSpec file as a Vitest
   entry, `@blazetrails/paper-trail/vitest`, with `withVersioning`, `beVersioned`,
   `haveAVersionWith` and `haveAVersionWithChanges`, and leave Cucumber out for good;
   (b) leave both out, and keep the helper private to this package's tests.
   Recommendation: (a). Apps need it to test their own models, and the port's specs
   need it either way. (`paper-trail-vitest-helpers`,
   and the matchers in `paper-trail-where-object-queries`)
2. **Default serializer.** Options: (a) keep upstream's YAML; (b) default to JSON.
   With YAML, an app that has a `text` column and permits no classes gets
   `Psych::DisallowedClass` on the first `reify`, because `created_at` is a
   `TimeWithZone`. That is also what Ruby does. Recommendation: (a), so rows from an
   existing Rails app read correctly, with the README recommending json columns and
   listing the classes to permit.
   (`paper-trail-serializers`)
3. **An upstream bug in `Request.with`.** With an invalid option, or options and no
   block, Ruby's `ensure` runs before `before` is set and empties the store
   (`lib/paper_trail/request.rb:80-88`). `enabled?` is then false and nothing is
   recorded for the rest of that request (confirmed by running the gem). Options: (a)
   keep the whole body inside the fork, so the damage ends with the call; (b) copy the
   bug. Recommendation: (a). It is what the fork gives without extra code, and
   silently losing audit rows is the worse outcome. Report it upstream.
   (`paper-trail-config-and-request-store`)
4. **Runtimes without Node's async context.** The fallback adapter runs `fork`'s block
   without isolating it, so overlapping `request(...)` blocks there share a
   `whodunnit`. Every use of `fork` in trails has this limit. Recommendation: document
   it, and add nothing here. (`paper-trail-parity-closeout`)

## Changelog

- 2026-12-23: initial RFC
