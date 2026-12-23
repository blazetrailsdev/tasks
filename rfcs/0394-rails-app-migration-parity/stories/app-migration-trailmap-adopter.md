---
title: "trailmap adopts the per-level report against its rails/ app"
status: ready
updated: 2026-12-23
rfc: "0394-rails-app-migration-parity"
cluster: app-adopters
packages: [app-parity]
deps:
  [
    app-migration-schema-level,
    app-migration-models-level,
    app-migration-controllers-level,
    app-migration-routes-level,
    app-migration-views-level,
    app-migration-jobs-mailers-channels-level,
    app-migration-gems-level,
    app-migration-config-level,
    app-migration-rails-api-readiness,
    app-migration-prebuilt-rails-manifests,
  ]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap (`blazetrailsdev/trailmap`) keeps its Rails app in `rails/` and its
trails port at the repo root. It is the first adopter outside the trails
monorepo, so it exercises the published CLI with no `vendor/`. It is
multi-database: `rails/db/{schema,hub_schema,queue_schema,stats_schema}.rb`
against `db/{schema,hub_schema,queue_schema,statsSync_schema}.ts`, it has
`rails/app/serializers` (no level in the taxonomy), and Minitest tests under
`rails/test`.

## Acceptance criteria

- [ ] trailmap installs the published `@blazetrails/app-parity` (no
      `vendor/rails` on disk) and a `parity.config.ts` at its root points at
      `rails/`.
- [ ] Each database is compared to its own trails schema; the `stats` /
      `statsSync` name difference is mapped in `levels.schema.databases`, not by
      code.
- [ ] `app/serializers/**` lands in a level set by `levels.<name>.paths`
      (or `other`), never silently dropped.
- [ ] Every level's drilldown is reviewed by hand once; false misses or
      matches are fixed or filed against this RFC with the trailmap
      `file:line`.
- [ ] trailmap's `parity.config.ts` is written with configuration keys only
      where possible; any exclusion it needs has a reason and a filed story or
      trailmap issue to remove it.
- [ ] trailmap's CI runs the report with per-level floors (a trailmap PR,
      linked from the trails PR).
