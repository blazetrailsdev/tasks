---
title: "homepage example and /trails/info/api name bin/trails openapi"
status: in-progress
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: ["trailties", "trails-tsc"]
deps: ["trails-openapi-command"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11010
claim: "2026-12-02T13:56:39Z"
assignee: "bun-trails-build-typecheck-sync-rpc-handle-fd"
blocked-by: null
closed-reason: null
---

## Context

trails#10993 moved examples and docs onto `bin/trails`, but `bin/trails openapi`
does not exist until `trails-openapi-command` lands, so three places still reach
the generator another way:

- `examples/homepage/scripts/openapi.mjs` seats a bare `RouteSet` as
  `Trails.application` and calls `buildOpenapi` from `@blazetrails/trails-tsc`
  directly; `examples/homepage/package.json` runs it as `openapi` and
  `check:openapi`, and the Website job in `.github/workflows/ci.yml` runs
  `pnpm --filter @blazetrails/example-homepage check:openapi`. The example's
  README records this as an exemption.
- `packages/trailties/lib/templates/trails/info/api.html.tse:38` tells the user
  to run `trails-tsc-views openapi`, and
  `packages/trailties/test/info-controller.trails.test.ts:98` asserts that text.
- `packages/trails-tsc/lib/cli.ts:14` is the usage line the hint copies.

## Acceptance criteria

- `examples/homepage` generates and drift-checks `openapi.json` and
  `app/javascript/api.generated.ts` through `bin/trails openapi` (with
  `--check` in CI); `scripts/openapi.mjs` is deleted and the README exemption
  note goes with it.
- The `/trails/info/api` empty state names `bin/trails openapi`, and its test
  asserts that.
- `grep -rn "trails-tsc-views openapi"` over `packages/` and `examples/`
  (outside `dist/`) finds only trails-tsc's own usage text and tests.
