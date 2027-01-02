---
title: "Bump trailmap to trails 0.1.0-alpha0.22 or later"
status: done
updated: 2027-01-02
rfc: "0136-trailmap"
cluster: null
packages: ["trailties", "trails-tsc"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#315
claim: "2027-01-02T03:14:47Z"
assignee: "bump-trailmap-to-the-release-with-trails-12023"
blocked-by: null
closed-reason: null
---

## Context

trails#12023 (`e40563ef5d`, 2026-12-29) turns the schema cache warm-up off for build boots. It merged after `0.1.0-alpha0.20` (2026-12-28). `0.1.0-alpha0.21` is the first release with it. trailmap pins `0.1.0-alpha0.19` (`package.json:36-65`).

`trailmap-builds-without-a-scratch-tasks-database` needs it. On alpha0.19, `TRAILS_ENV=production pnpm exec trails-tsc-views build --views app/views` with no `TASKS_DATABASE` fails with "No database file specified. Missing argument: database", which is the `Dockerfile:29` step.

alpha0.21 is not enough. `@blazetrails/sidekiq` needs `>=0.1.0-alpha0.22` (sidekiq `package.json:66`), and `trailmap-installs-the-private-sidekiq-package` waits for this bump.

alpha0.20 fixed a refused sign-in that answered 404. The bump turns the `it.fails` at trailmap `test/requests/sign-in.test.ts:136` red, and `rails/DEVIATIONS.md` says to make it a plain `it` then.

CLAUDE.md: a bump is its own PR, with nothing else in it.

## Acceptance criteria

- Every `@blazetrails/*` version in trailmap's `package.json` is one release, 0.1.0-alpha0.22 or later.
- The PR changes nothing else, except `tmp/openapi.json` when its generator writes a different document, and the sign-in test with its entry in `rails/DEVIATIONS.md`.
- `trailmap-builds-without-a-scratch-tasks-database` is unblocked.
