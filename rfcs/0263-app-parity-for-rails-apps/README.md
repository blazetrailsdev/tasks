---
rfc: "0263-app-parity-for-rails-apps"
title: "App parity: compare an existing Rails app with its trails port"
status: closed
created: 2026-11-29
updated: 2026-12-30
owner: "@deanmarano"
packages:
  - app-parity
  - activerecord
  - activerecord-cli
  - trailties
  - website
  - "activesupport"
clusters:
  - parity-app-core
  - parity-surfaces
  - adopters
  - scaffold
---

# RFC 0263 — App parity: compare an existing Rails app with its trails port

## Summary

trails measures its own gem ports with `parity:api` and `parity:test`. For
applications it has only `pnpm parity:app` (`packages/parity/lib/app-compare/`, formerly `scripts/parity/app-compare/`,
trails#10907), which is wired to Writebook and counts method names and test
names. This RFC turns that tool into `@blazetrails/app-parity`, a package a user
installs in their trails app. Pointed at their existing Rails app, it reports
how far the port has come on four surfaces: code (methods and tests), models
(the macros Rails models are built from), the database schema, and gem
dependencies. It can also scaffold a starting port from the same extraction.
Writebook is the first adopter and the acceptance case.

## Motivation

- `parity:app` is the only tool for apps, and it is repo-internal. `APPS` is a
  constant (`writebook` → `vendor/writebook/v1.2.9`), and it imports
  `scripts/parity/conventions.ts` and `scripts/test-compare/`. Nothing can be
  installed.
- It leaves out what matters most in a real app. Its header says the methods a
  macro generates (`attr_*`, `delegate`, associations, `enum`) "are not counted
  on either side". A Rails model is mostly macros, so a port with no associations
  can still score 100% on API.
- Nothing compares schemas. A port that should be drop-in has to read the same
  database, and right now a renamed column or a missing index only shows up at
  runtime.
- Nothing tells a user whether their gems are covered. trails ports gems one
  package at a time (RFC 0193, 0227, 0228, and Campfire's in 0262). The first
  thing a prospective user asks is "which of my `Gemfile.lock` entries block
  me?", and that answer currently comes from reading `vendor/sources.ts` by hand.
- Writebook today: API 296/307, tests 312/315 (`0332-parity/writebook-parity-app-in-ci`).
  Those numbers say nothing about models, schema or gems.

## Design

### Package and config

`packages/app-parity` (`@blazetrails/app-parity`) holds the app-compare core,
the Prism-based `extract-ruby-app.rb`, and the naming helpers it needs. The
in-repo `scripts/` versions re-export from it, so there is only one
implementation. The trails app describes the comparison in a `parity.config.ts`:

```ts
import { defineParityConfig } from "@blazetrails/app-parity";

export default defineParityConfig({
  rails: { root: "../my-rails-app" }, // any path on disk; not booted
  port: { root: "." },
  surfaces: ["api", "tests", "models", "schema", "deps"],
  floors: { api: 92.1, models: 80 },
});
```

The tool runs as the bin `trails-parity`, or as `trails parity` through the
trailties command loader. Extraction is **static**: `ruby` ≥ 3.3 and `prism`
parse the Rails app's source, and the app is never booted. The user does not
need a working Bundler install or a database for the Rails app. That is enough
for a migration tool, and it keeps the tool safe to run on untrusted checkouts
(see Alternatives).

### Surfaces

| Surface  | Ruby side                                                                                                               | trails side                                     | Reports                                               |
| -------- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------- |
| `api`    | `def`s and `scope`s per file (today's `parity:app`)                                                                     | TS members at `rubyFileToTs` paths              | missing methods                                       |
| `tests`  | Minitest `test "…"` / `def test_*`                                                                                      | Vitest `it` / `test` titles                     | missing tests                                         |
| `models` | associations, validations, callbacks, `scope`, `enum`, `delegate`, attachments, `store`, `serialize`, included concerns | the same declarations in trails models          | missing, extra and option-mismatched macros per model |
| `schema` | `db/schema.rb` (Prism)                                                                                                  | the port's `db/schema.ts` (`ar db:schema:dump`) | tables, columns, types, null/default, indexes, FKs    |
| `deps`   | `Gemfile.lock`                                                                                                          | a gem → `@blazetrails/*` registry (shipped)     | ported / framework / not-needed / unported, drift     |

`models` compares literal option values after camelCase mapping. A non-literal
option, such as a lambda or a constant, is compared by presence only and flagged.
The trails schema side is `db/schema.ts`, the `Schema.define` file activerecord-cli's
`ar db:schema:dump` already writes (e.g. `examples/electron-writebook/db/schema.ts`)
and `packages/activerecord-cli/lib/tsc-wrapper/schema-ts-parser.ts` already parses;
no new dump format is needed.

The `deps` registry is generated from each package's existing `mirrors` field and `vendor/sources.ts`
at release time and shipped as JSON, so the report works offline and matches the
installed version.

### Report and floors

There is one summary line per surface, `--missing` for the detail, and `--json`
for a versioned document (`schemaVersion: 1`). Floors come from config or
`--min-<surface>`. They fail the run when a surface drops below its floor.
`--write-floors` only ever raises them, the same only-shrink ratchet the
in-repo gates use.

### Scaffold (port from scratch)

`trails parity init` writes the config by detecting the Rails app's layout.
`trails parity scaffold` uses the same extraction to fill in what is missing.
It writes models with their macros declared, method bodies as
`NotImplementedError("<file>:<line>")` stubs, and the trails schema generated
from `db/schema.rb`. It never overwrites a file and can be run again, so
scoring and scaffolding are one loop: scaffold, port bodies, re-score.

### Writebook as first adopter

`examples/electron-writebook/parity.config.ts` replaces the `APPS` constant, and
`pnpm parity:app writebook` becomes an alias for it. The 0332 story
`writebook-parity-app-in-ci` adds the CI step, which uses this package's floors.
`writebook-enroll-in-parity-api` (the full `parity:api` call/arg stack through
`APP_PACKAGE_ROOTS`, trails#10888) is in 0332. That stack is trails-internal
and goes deeper than this package does. Campfire (RFC 0262) becomes the second
adopter once its port has models.

## Non-goals

- **HTTP / route differential replay:** sending the same requests to both apps
  and diffing responses. It needs both apps booted with seeded data, and that
  belongs in its own RFC once the static surfaces exist.
- **Views, jobs, mailers and channels:** moved to the `rails-app-migration-parity` RFC
  (`app-migration-views-level`, `app-migration-jobs-mailers-channels-level`).
- **Running the Rails test suite against the port:** out of scope. The `tests`
  surface counts names only.
- **`structure.sql` apps:** moved to the `rails-app-migration-parity` RFC
  (`app-migration-schema-structure-sql`). Until that story lands, `init`
  disables the `schema` surface for such an app and says so. That ends with
  `init-keeps-the-schema-level-for-structure-sql` (the `app-parity-on-large-apps` RFC),
  because its migrations are counted now.
- **RSpec:** moved to the `rails-app-migration-parity` RFC
  (`app-migration-tests-level-rspec`). Until that story lands, `spec/` is
  detected and the `tests` surface is turned off.
- **Controllers, routes, config, and a per-level report:** never in this RFC's
  surfaces; owned by the `rails-app-migration-parity` RFC, which layers its levels on this
  RFC's package and surfaces.
- **Call-set / argument parity for app code:** that is `parity:api`'s job, and
  it stays repo-internal (0332 `writebook-enroll-in-parity-api`).
- **Publishing a Ruby gem:** the Rails side needs only `ruby` + `prism`, so
  there is no gem to install in the Rails app.

## Alternatives considered

- **Runtime extraction (`bin/rails runner` + reflection):** more accurate for
  metaprogrammed models (`reflect_on_all_associations`, `validators`), but it
  needs the Rails app bundled, configured and connected to a database, and it
  runs the app's code. Static first; a `--reflect` mode can be added later if
  static misses turn out to matter (Open question 1).
- **A Ruby gem plus an npm package:** cleaner manifests on the Rails side, but
  two release trains, and the user has to change their Rails app. The existing
  Prism extractor already works without one.
- **Diffing live databases:** this catches drift that `schema.rb` hides, but it
  needs credentials and running servers. Both sides already dump declarative
  schemas.

## Rollout

1. Core — `app-parity-package`
2. Surfaces (parallel) — `models-ruby-macro-extract` → `models-macro-surface`, `schema-compare`, `gem-dependency-map`
3. Report — `report-and-floors`; `app-parity-init` (parallel with phase 2)
4. Adopters — `writebook-adopts-app-parity`
5. Scaffold — `port-scaffold`
6. Docs — `app-parity-guide`

## Verification

- Writebook runs all five surfaces in CI (the vendor-populating Rails comparison job, which has Ruby + Prism) with floors set, and the `APPS`
  constant is gone.
- A fresh `npm i -D @blazetrails/app-parity` in an app outside the monorepo,
  pointed at a Rails checkout, produces the report with only `ruby` + `prism`
  installed.
- `trails parity scaffold` into an empty port directory pointed at
  `vendor/writebook/v1.2.9` gives 100% on `models`
  and `schema`, and the result typechecks.
- `deps` on the Campfire lockfile: every gem in RFC 0262's §Gems ported as packages table (cluster `campfire-deps`) is classified `ported` once its story is `done` and `unported` before, and no other direct dependency of Campfire is `unported` except `kredis`, which `@blazetrails/redis` does not cover (operator ruling, 2026-12-25). `platform_agent` and `surfguard` count as `ported` from their private `examples/chat` packages, and the report says they are not on npm (same ruling).

## Open questions

1. **Static only, or an opt-in `--reflect` mode?** Recommendation: static for
   v1. Measure how many writebook/campfire macros static parsing misses, then
   decide.
2. **RSpec support.** Resolved: deferred to the `rails-app-migration-parity` RFC
   (`app-migration-tests-level-rspec`).
3. **Package name.** `@blazetrails/app-parity` versus folding it into trailties as
   `trails parity`. Recommendation: a separate package, with trailties
   registering the command. That keeps prism and the Ruby script out of every
   app's dependencies.

## Stories

| Story                         | Est. LOC | Deps                                                                                 |
| ----------------------------- | -------- | ------------------------------------------------------------------------------------ |
| `app-parity-package`          | 400      | —                                                                                    |
| `models-ruby-macro-extract`   | 250      | `app-parity-package`                                                                 |
| `models-macro-surface`        | 350      | `app-parity-package`, `models-ruby-macro-extract`                                    |
| `schema-compare`              | 400      | `app-parity-package`                                                                 |
| `gem-dependency-map`          | 350      | `app-parity-package`                                                                 |
| `report-and-floors`           | 250      | `app-parity-package`, `models-macro-surface`, `schema-compare`, `gem-dependency-map` |
| `app-parity-init`             | 200      | `app-parity-package`                                                                 |
| `writebook-adopts-app-parity` | 120      | `report-and-floors`, `writebook-enroll-in-parity-api`, `writebook-parity-app-in-ci`  |
| `app-parity-guide`            | 200      | `writebook-adopts-app-parity`, `app-parity-init`, `port-scaffold`                    |
| `port-scaffold`               | 500      | `models-macro-surface`, `schema-compare`, `app-parity-init`                          |

## Changelog

- 2026-11-29: initial RFC
- 2026-11-29: review — schema side is `db/schema.ts`; registry from `mirrors`; publish via `release.yml`; split models extractors; dep/phase fixes; CI job for Writebook
- 2026-12-18: Non-goals for views, jobs, mailers, `structure.sql` and RSpec point at the `rails-app-migration-parity` RFC; app-compare path updated
