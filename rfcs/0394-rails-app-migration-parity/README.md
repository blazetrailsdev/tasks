---
rfc: "0394-rails-app-migration-parity"
title: "Rails app migration parity: a per-level report for porting a Rails app to trails"
status: active
created: 2026-12-18
updated: 2026-12-25
owner: "@deanmarano"
packages:
  - parity
  - app-parity
  - "website"
clusters:
  - app-levels
  - app-readiness
  - app-tooling
  - app-adopters
  - gem-porting
  - "adopters"
---

# RFC 0394 — Rails app migration parity: a per-level report for porting a Rails app to trails

## Summary

Make trails' parity tooling useful to someone porting their own Rails app to
trails. A Rails app has a known layout, so every report is broken down **by
level**: database schema, models, controllers, routes, views, jobs / mailers /
channels, gems, config / initializers, and tests (Minitest and RSpec). Each
level has its own percentage and a file / item drilldown, and the levels roll
up into one overall number. Beyond scoring what is ported, the tool says what
is **ready** to port (which Rails APIs the app calls that trails has not
ported), checks query behavior, and plans the port order. When the blocker is
a gem trails has not ported, it helps the user port that gem too: which gem
to start with, a package set up the way trails ports gems, and a score for it.

This RFC builds on the `app-parity-for-rails-apps` RFC (0263), which already
owns the package, config, init, the gem / schema / model-macro surfaces,
floors, and scaffolding. Stories here dep on those stories and do not repeat
them. The 0263 surfaces become levels of this taxonomy.

## Motivation

- `pnpm parity:app` (`packages/parity/lib/app-compare/app-compare.ts`) is the
  only app tool. It hardcodes one target in `APPS` (`app-compare.ts:38-43`,
  `writebook` → `vendor/writebook/v1.2.9`) and its denominator is only the
  `def`s and `scope`s a file writes (`app-compare.ts:12-14`); macro-generated
  surface is uncounted. Its Prism extractor walks `{app,lib,test}/**/*.rb`
  (`extract-ruby-app.rb:85`) and splits only into `api` and `test`.
- RFC 0263 adds `models`, `schema` and `deps` surfaces. Its Non-goals exclude
  views, jobs, mailers, `structure.sql` and RSpec, and it has no surface for
  controllers, routes, channels or config. Together those are most of a
  typical app's files.
- A surface split by mechanism (`api`, `tests`) does not answer the porter's
  question: "how far along is my controllers layer, and what blocks it?" The
  Rails directory layout already answers "which level is this file", so the
  report should use it.
- No tool says whether the trails **framework** is ready for an app. A model
  can be fully ported and still call an unported Rails API. The facts to answer
  that exist (the api-compare manifests), but nothing reads an app's call sites against them.
- `parity:app` re-extracts the whole app on every run and needs `vendor/rails`
  for the Rails side; neither works for an outside user.

## Design

### Levels

| Level         | Rails side                                                                                        | trails side                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `schema`      | `db/schema.rb`, `db/structure.sql`, `db/migrate/*`                                                | `db/schema.ts`, `db/migrate/*`                                                      |
| `models`      | `app/models/**` (associations, validations, callbacks, enums, scopes, `store_accessor`, concerns) | `app/models/**`                                                                     |
| `controllers` | `app/controllers/**` (actions, `before_action` filters, strong params)                            | `app/controllers/**`                                                                |
| `routes`      | `config/routes.rb` (as `rails routes` would print it)                                             | the port's `config/routes.ts` route set                                             |
| `views`       | `app/views/**` (templates, partials, layouts), `app/helpers/**`                                   | `app/views/**` (`.tse`), `app/helpers/**`                                           |
| `jobs`        | `app/jobs/**`, `app/mailers/**`, `app/channels/**`                                                | the same directories                                                                |
| `gems`        | `Gemfile.lock`                                                                                    | `@blazetrails/*` packages and their parity scores, local gem packages, or "no port" |
| `config`      | `config/application.rb`, `config/environments/*`, `config/initializers/*`                         | `config/*.ts`, `config/initializers/*`                                              |
| `tests`       | `test/**` (Minitest), `spec/**` (RSpec)                                                           | Vitest files                                                                        |

The mapping from a Rails path to a level is a table, not per-level code, so a
file outside it (`lib/**`) lands in an `other` level instead of disappearing.

### Configuration: one `levels` block in `parity.config.ts`

Every level is configured in the app's `parity.config.ts` (0263's
`defineParityConfig`), under one `levels` key whose sub-keys are the level
names. A level's settings are never CLI-only and no level hardcodes an app;
a flag (`--execute`, `--level`) only overrides or narrows a config value for
one run. The one other file is the opt-in generated baseline below, which the
config names. Keys come in two kinds, and the difference is the
point of the design:

- **Configuration** describes the app: where a level's files are (`paths`),
  how databases pair (`schema.databases`), app-specific macros
  (`models.macros`), template extensions, scope arguments, local gem packages.
  It changes no score and is expected to stay.
- **Exclusions** take something out of the count: `exclude` (files, items,
  routes, settings or gems) and `disabled` (a whole level). They are allowed,
  but each one is debt. **The goal is a `parity.config.ts` with no
  exclusions**, the same burndown rule trails applies to its own deviation
  registers.

```ts
export default defineParityConfig({
  rails: { root: "rails" },
  port: { root: "." },
  levels: {
    schema: { databases: { primary: "schema", stats: "statsSync" } },
    models: {
      macros: { acts_as_list: ["scope", "column"] },
      exclude: [
        {
          path: "app/models/legacy_import.rb",
          reason: "one-off 2019 import, deleted after cutover",
        },
      ],
      floor: 80,
    },
    views: { paths: ["app/views/**", "app/components/**"] },
    other: { paths: ["app/serializers/**"] },
    gems: { localPackages: { "my-gem": "packages/my-gem" } },
  },
  query: { execute: false, scopeArgs: {} },
});
```

Rules every level follows. The tool enforces nothing on its own: floors, the
exclusion ratchet and the baseline are all off until the app's config turns
them on.

- Every exclusion is an object with a non-empty `reason`; the config type
  rejects a bare string.
- The report prints each level's exclusion count beside its percentage, a total
  in the summary, and every excluded item in the drilldown. JSON carries both
  the score and a `strict` score that counts excluded items as missing; the
  overall rollup shows both, so a config cannot reach 100% by excluding.
- When the app turns the ratchet on, the exclusion count per level is
  only-shrink, ratcheted with the floors (`app-migration-per-level-ratchet`):
  adding one fails the check until it is recorded deliberately with
  `--write-floors --accept-exclusions`. Seeding a baseline is such a
  deliberate act and records the seeded count as the starting point.
- A `disabled` level is reported as `disabled (<reason>)`, never as 0% or 100%;
  it counts as every item missing in the `strict` rollup.
- Burndown from a full baseline is opt-in: `trails-parity exclusions seed`
  writes every missing item as a generated exclusion into sharded,
  line-per-entry files outside `parity.config.ts`, with `prune` and an optional
  set-semantics git merge driver so parallel branches do not conflict
  (`app-migration-exclusion-baseline`). The tool offers this workflow; it
  never imposes it.
- `paths` replaces a level's default globs; a file two levels claim is a
  config error naming both globs, not a silent pick.
- 0263's `surfaces` and `floors` keys are read as aliases (`surfaces` leaving a
  level out becomes `disabled` with reason `"0263 surfaces"`).
- The config type is generated from the level registry, so a typo in a level
  name or key fails typechecking.

Each level reports `matched / total`, a percentage, exclusions and per-file
items; the overall rollup weights levels by item count. The JSON document is
the 0263 `schemaVersion` report with a `levels` key.

### Readiness, behavior and planning

- **Readiness.** Scan the app's Ruby for calls into Rails, resolve each against
  the api-compare manifests, and list per level the
  Rails APIs the app uses that trails has not ported.
- **Query behavior.** Feed the app's scopes and relation chains through the
  `lib/pipeline/query` runner (`node/dump.ts`, `ruby/dump.rb`, `diff.ts`) and
  diff the SQL, so a model level at 100% by name also matches by behavior.
- **Port order.** Topologically sort models by associations and concerns and
  emit the order; stubs come from 0263 `port-scaffold`, not a second generator.
  Method bodies stay with the `ruby-ts-codegen` RFC (0185).

### Porting additional gems

A `no port` gem is the most common blocker an app hits. The tool ranks
unported gems by how much the app uses them and by their own dependencies,
then `trails-parity gem init <gem>` fetches the locked version and sets up a
package the way trails ports gems: `package.json` `mirrors`, a package-owned
`parity.config.ts` (RFC 0280), file and test stubs. `trails-parity gem <dir>`
scores that package by method and test presence, and the app's gems level
counts it as `ported (local)`. The full call/argument/mark gate stack stays
internal; a port good enough to adopt upstream carries what trails needs to
take it in.

### Packaging and performance

Level code, the CLI and the shipped manifests live in `@blazetrails/app-parity`
(`packages/app-parity`, created by 0263 `app-parity-package`).
`@blazetrails/parity` stays `private: true` and keeps the internal gates; the
app package imports the shared helpers it needs from it at build time.
`app-parity-package` lifts from `packages/parity/lib/app-compare/`.

The user-facing CLI ships with prebuilt Rails-side manifests so no
`vendor/rails` is needed; the internal gates stay internal. App extraction is
content-hash keyed through `packages/parity/lib/shared-cache.ts`, so a re-run
only re-parses changed files.

## Non-goals

- **Config-driven targets and the `APPS` registry:** owned by 0263
  `app-parity-package`, `app-parity-init` and `writebook-adopts-app-parity`.
- **Gemfile.lock parsing, schema.rb parsing, model-macro extraction, floors,
  scaffold:** owned by 0263 (`gem-dependency-map`, `schema-compare`,
  `models-ruby-macro-extract`, `models-macro-surface`, `report-and-floors`,
  `port-scaffold`). Stories here only extend them.
- **Booting either app or replaying HTTP:** static extraction only, as in 0263;
  the one exception is the opt-in `--execute` query level (Open question 4).
- **Ruby-to-TS body generation:** the `ruby-ts-codegen` RFC (0185).

## Alternatives considered

- **Fold all of this into RFC 0263:** 0263 is the package and its first
  surfaces, and is scoped to land on its own. A second RFC keeps 0263 small,
  makes the level taxonomy an explicit decision, and records the scope
  hand-over in 0263's amended Non-goals instead of rewriting it.
- **Per-level code instead of a path table:** every app with a nonstandard
  directory would need code; a table plus config overrides does not.

## Rollout

1. Taxonomy — `app-migration-level-taxonomy-and-report`
2. Static levels (parallel) — `app-migration-schema-level`,
   `app-migration-models-level`, `app-migration-controllers-level`,
   `app-migration-routes-level`, `app-migration-views-level`,
   `app-migration-tests-level-rspec`, `app-migration-rails-api-readiness`
3. Levels that build on phase 2 — `app-migration-schema-structure-sql`,
   `app-migration-jobs-mailers-channels-level` (after views),
   `app-migration-config-level` (after readiness),
   `app-migration-prebuilt-rails-manifests` then `app-migration-gems-level`
4. Behavior and planning — `app-migration-query-behavior-parity`,
   `app-migration-port-order-planner`
5. Adopters — `app-migration-campfire-adopter`, `app-migration-trailmap-adopter`
6. Gem porting — `app-migration-gem-port-order`, `app-migration-gem-port-init`,
   `app-migration-gem-parity-outside-monorepo`
7. Ratchet and speed — `app-migration-per-level-ratchet` (after writebook's CI
   step lands in 0263 / 0332), then `app-migration-exclusion-baseline`;
   `app-migration-incremental-extraction` any time after phase 1

## Verification

- `trails-parity --config examples/electron-writebook/parity.config.ts`
  prints nine levels plus `other`, each with a percentage, and every item today's `parity:app`
  extracts (`def`, `scope`, test name) appears in exactly one level.
- writebook's, Campfire's and trailmap's `parity.config.ts` files print their
  exclusion counts, and each count only goes down over the RFC's life; the
  target is zero.
- `examples/chat` (the Campfire port, against `vendor/campfire/v1.5.13`) and
  trailmap (port at its root, Rails app in `rails/`, four databases) both run
  every level in CI with per-level floors, trailmap from the published package
  with no `vendor/` on disk.
- On Campfire (RFC 0262) the readiness report lists every unported Rails API
  the app calls, and each listed API resolves to a `vendor/rails` `file:line`.
- On trailmap or Campfire, one unported direct gem is set up with
  `gem init`, scored by `trails-parity gem`, and shown as `ported (local)` in
  the app's gems level.
- A second run with no file changes re-parses zero Ruby files.
- The published CLI runs in a directory with no `vendor/` on disk.

## Open questions

1. **Level weights in the rollup.** Resolved (2026-12-25,
   `app-migration-level-taxonomy-and-report`): item count. The rollup is matched
   items over counted items across all levels, so it equals the share of the
   app's items that are ported. Equal weights would let a two-item level move
   the number as much as `models`, and configurable weights would let a config
   raise the score without porting anything.
2. **RSpec name mapping.** `describe` / `context` / `it` joined with spaces
   (recommended, matches Vitest nesting) or only the leaf `it`. Defer to
   `app-migration-tests-level-rspec`.
3. **Scope overlap with RFC 0263.** 0263's Non-goals exclude views, jobs,
   mailers, `structure.sql` and RSpec; this RFC brings all five in
   (`app-migration-views-level`, `app-migration-jobs-mailers-channels-level`,
   `app-migration-schema-structure-sql`, `app-migration-tests-level-rspec`),
   which also reverses 0263 `schema-compare`'s "report structure.sql as
   unsupported" criterion. Resolved (operator, 2026-12-18): 0263's Non-goals,
   its RSpec open question and that criterion now point here, in this PR.
4. **Executing app code.** `app-migration-query-behavior-parity` loads app
   models under an opt-in `--execute`; 0263 promises the tool is safe on
   untrusted checkouts. Recommendation: keep `query.execute` off by default
   and document it as unsafe for untrusted apps. Defer to
   `app-migration-query-behavior-parity`.

## Stories

| Story                                       | Est. LOC | Deps                                                                                                                                                                                                                                                                                                                                           |
| ------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app-migration-level-taxonomy-and-report`   | 350      | `app-parity-package`                                                                                                                                                                                                                                                                                                                           |
| `app-migration-schema-level`                | 300      | `app-migration-level-taxonomy-and-report`, `schema-compare`                                                                                                                                                                                                                                                                                    |
| `app-migration-schema-structure-sql`        | 450      | none                                                                                                                                                                                                                                                                                                                                           |
| `app-migration-models-level`                | 300      | `app-migration-level-taxonomy-and-report`, `models-macro-surface`                                                                                                                                                                                                                                                                              |
| `app-migration-controllers-level`           | 400      | `app-migration-level-taxonomy-and-report`                                                                                                                                                                                                                                                                                                      |
| `app-migration-routes-level`                | 550      | `app-migration-level-taxonomy-and-report`                                                                                                                                                                                                                                                                                                      |
| `app-migration-views-level`                 | 300      | `app-migration-level-taxonomy-and-report`                                                                                                                                                                                                                                                                                                      |
| `app-migration-jobs-mailers-channels-level` | 250      | `app-migration-level-taxonomy-and-report`, `app-migration-views-level`                                                                                                                                                                                                                                                                         |
| `app-migration-config-level`                | 250      | `app-migration-level-taxonomy-and-report`, `app-migration-rails-api-readiness`                                                                                                                                                                                                                                                                 |
| `app-migration-tests-level-rspec`           | 400      | `app-migration-level-taxonomy-and-report`                                                                                                                                                                                                                                                                                                      |
| `app-migration-rails-api-readiness`         | 500      | `app-migration-level-taxonomy-and-report`                                                                                                                                                                                                                                                                                                      |
| `app-migration-prebuilt-rails-manifests`    | 400      | `app-migration-rails-api-readiness`, `app-parity-package`                                                                                                                                                                                                                                                                                      |
| `app-migration-gems-level`                  | 200      | `app-migration-level-taxonomy-and-report`, `gem-dependency-map`, `app-migration-prebuilt-rails-manifests`                                                                                                                                                                                                                                      |
| `app-migration-query-behavior-parity`       | 500      | `app-migration-models-level`, `app-migration-schema-level`                                                                                                                                                                                                                                                                                     |
| `app-migration-port-order-planner`          | 300      | `app-migration-models-level`, `port-scaffold`, `app-migration-rails-api-readiness`                                                                                                                                                                                                                                                             |
| `app-migration-per-level-ratchet`           | 200      | `app-migration-level-taxonomy-and-report`, `report-and-floors`, `writebook-adopts-app-parity`, `writebook-parity-app-in-ci`                                                                                                                                                                                                                    |
| `app-migration-exclusion-baseline`          | 450      | `app-migration-level-taxonomy-and-report`, `app-migration-per-level-ratchet`                                                                                                                                                                                                                                                                   |
| `app-migration-incremental-extraction`      | 300      | `app-migration-level-taxonomy-and-report`                                                                                                                                                                                                                                                                                                      |
| `app-migration-campfire-adopter`            | 200      | `app-migration-schema-level`, `app-migration-models-level`, `app-migration-controllers-level`, `app-migration-routes-level`, `app-migration-views-level`, `app-migration-jobs-mailers-channels-level`, `app-migration-gems-level`, `app-migration-config-level`, `app-migration-rails-api-readiness`                                           |
| `app-migration-trailmap-adopter`            | 200      | `app-migration-schema-level`, `app-migration-models-level`, `app-migration-controllers-level`, `app-migration-routes-level`, `app-migration-views-level`, `app-migration-jobs-mailers-channels-level`, `app-migration-gems-level`, `app-migration-config-level`, `app-migration-rails-api-readiness`, `app-migration-prebuilt-rails-manifests` |
| `app-migration-gem-port-order`              | 300      | `app-migration-gems-level`, `app-migration-rails-api-readiness`                                                                                                                                                                                                                                                                                |
| `app-migration-gem-port-init`               | 450      | `app-migration-gem-port-order`, `port-scaffold`, `package-parity-config-owns-marks-and-source`                                                                                                                                                                                                                                                 |
| `app-migration-gem-parity-outside-monorepo` | 450      | `app-migration-gem-port-init`, `app-migration-prebuilt-rails-manifests`                                                                                                                                                                                                                                                                        |

## Changelog

- 2026-12-18: initial RFC
- 2026-12-18: review — exact-once item check, SQLite query harness, 0263 scope open question
- 2026-12-18: review — missing deps, package home, 0263 non-goal list, structure.sql split out, opt-in `--execute` query level, routes DSL, gems `partial` rule, `--config` verification, jobs fixtures
- 2026-12-18: add Campfire (`examples/chat`) and trailmap adopter stories; multi-database schema level
- 2026-12-18: Open question 3 resolved; 0263 amended to point here
- 2026-12-18: gem-porting cluster — gem port order, `gem init`, gem parity outside the monorepo
- 2026-12-18: every level configured through one `levels` block in `parity.config.ts`; per-level keys in each story
- 2026-12-18: configuration vs exclusions — exclusions need a reason, are reported, ratcheted only-shrink and scored `strict`; goal is zero
- 2026-12-18: opt-in generated exclusion baseline (sharded, prune, set-semantics merge driver); nothing enforced by default
- 2026-12-18: regrade — stale 0263 path note, alternatives, config/flag wording, rollout order, gems trails side, seeding vs ratchet
- 2026-12-25: Open question 1 resolved: the rollup weights levels by item count
- 2026-12-30: `app-migration-schema-structure-sql` no longer waits for `app-migration-schema-level`; the user guide gets the Rails version policy (the `app-parity-on-large-apps` RFC)
