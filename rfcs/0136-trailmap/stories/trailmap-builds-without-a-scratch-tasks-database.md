---
title: "trailmap-builds-without-a-scratch-tasks-database"
status: blocked
updated: 2026-12-29
rfc: "0136-trailmap"
cluster: null
packages: []
deps:
  - trails-tsc-and-views-build-require-a-database
  - bump-trailmap-to-the-release-with-trails-12023
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-29T20:45:12Z"
assignee: "hub-and-stats-connect-through-connects-to"
blocked-by: "Needs a published @blazetrails release with trails#12023, which merged after 0.1.0-alpha0.20 (the newest on npm), and the trailmap bump to it: bump-trailmap-to-the-release-with-trails-12023. On alpha0.19 the production views build still fails without TASKS_DATABASE."
closed-reason: null
---

## Context

`trails-tsc` and `trails-tsc-views build` needed a database because booting the app warmed the schema cache. trails#12023 turns that warm-up off for build boots (`packages/trails-tsc/lib/build-views.ts`, `initializeForBuild`; `packages/trailties/lib/trailties/active-record.ts`, `config.activeRecord.warmSchemaCache`), so both run in an app whose database config has no file and no URL.

trailmap still passes a scratch `TASKS_DATABASE` for the build, added by trailmap#151: the CI typecheck job, `Dockerfile` (the `trails-tsc-views build` and `pnpm run build` steps), `scripts/smoke-boot.sh` and `scripts/dashboard-e2e.sh`. This is the trailmap half of `trails-tsc-and-views-build-require-a-database`.

Rails: `SECRET_KEY_BASE_DUMMY=1 rails assets:precompile` needs no `DATABASE_URL`, because a connection is made on first use.

## Acceptance criteria

- trailmap's vendored trails includes trails#12023.
- The four build steps above run without a scratch `TASKS_DATABASE`, and trailmap CI is green. A `TASKS_DATABASE` that a migration or a running server needs stays.
