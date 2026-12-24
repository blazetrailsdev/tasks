---
title: "Concurrent vitest runs race on the trailties app template"
status: done
updated: 2026-12-24
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11789
claim: "2026-12-24T02:42:07Z"
assignee: "ar-i18n-test-leaks-replaced-backend"
blocked-by: null
closed-reason: null
---

## Context

Two `vitest run` processes in one checkout that both load the `trailties`
project destroy each other's app template. Seen in red-59e0fdb7 (trails#11706)
when three filtered runs of `packages/vite-plugin-trails/test/build.trails.test.ts`
were started together: two died in global setup before any test ran.

- `packages/trailties/test/support/isolation/paths.ts:15` puts the template at
  the shared path `tmp/templates/app_template`, and the project's isolation
  global setup regenerates it there at the start of every run.
- One process failed with `ENOENT: process.cwd failed ... uv_cwd` inside
  `AppGenerator.inside` (`packages/thor/lib/actions.ts:158`), the other with
  `ENOENT ... tmp/templates/app_template/config/application.ts`.

`concurrent-vitest-runs-race-on-precompiled-fixture-build` (done, trails#11165)
fixed the same kind of race for the precompiled-views fixture only.

## Acceptance criteria

- Two concurrent `vitest run` processes over `trailties`-project files in one
  checkout both pass global setup and run their tests.
- A run never reads a template that another process is deleting or half-writing.
- No skip or baseline row is added.
