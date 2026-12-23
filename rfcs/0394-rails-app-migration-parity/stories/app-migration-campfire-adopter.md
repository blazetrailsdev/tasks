---
title: "Campfire port (examples/chat) adopts the per-level report"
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

The Campfire port is `examples/chat` ("a trails port of 37signals'
once-campfire", `examples/chat/package.json:6`), ported from
`vendor/campfire/v1.5.13` (RFC 0262). It is already enrolled in the gem gates
as `APP_PACKAGE_ROOTS.chat` (`packages/parity/lib/api-compare/config.ts:186`)
but has no app-level report. Unlike writebook it has real jobs
(`app/jobs/room`, `app/jobs/bot`), channels, a Minitest suite under `test/`,
and four schemas (`examples/chat/db/{schema,cable_schema,cache_schema,queue_schema}.ts`).

## Acceptance criteria

- [ ] `examples/chat/parity.config.ts` points at `vendor/campfire/v1.5.13`, and
      `trails-parity --config examples/chat/parity.config.ts` prints every
      level with a percentage.
- [ ] Every level's drilldown is reviewed by hand once: any item that is a
      false miss or false match is fixed in the level's extractor or filed as a
      story against this RFC, with the Campfire `file:line`.
- [ ] The readiness report runs on Campfire and each unported Rails API it
      lists resolves to a `vendor/rails` `file:line`.
- [ ] `examples/chat/parity.config.ts` has no exclusions, or each one has a
      reason and a story against this RFC to remove it.
- [ ] Per-level floors are recorded at the measured values and run in the CI
      job that runs writebook's.
