---
title: "Bump trailmap to the first trails release that contains trails#12023"
status: draft
updated: 2026-12-29
rfc: "0136-trailmap"
cluster: null
packages: ["trailties", "trails-tsc"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#12023 (`e40563ef5d`, 2026-12-29) turns the schema cache warm-up off for build boots. It merged after `0.1.0-alpha0.20` (2026-12-28), the newest release on npm, so no published `@blazetrails/*` build has it. trailmap pins `0.1.0-alpha0.19` (`package.json:36-65`).

`trailmap-builds-without-a-scratch-tasks-database` needs it. On alpha0.19, `TRAILS_ENV=production pnpm exec trails-tsc-views build --views app/views` with no `TASKS_DATABASE` fails with "No database file specified. Missing argument: database", which is the `Dockerfile:29` step.

CLAUDE.md: a bump is its own PR, with nothing else in it.

## Acceptance criteria

- A `@blazetrails/*` release that contains trails#12023 is on npm.
- Every `@blazetrails/*` version in trailmap's `package.json` is that release, in a PR that changes nothing else (and `tmp/openapi.json` when its generator writes a different document).
- `trailmap-builds-without-a-scratch-tasks-database` is unblocked.
