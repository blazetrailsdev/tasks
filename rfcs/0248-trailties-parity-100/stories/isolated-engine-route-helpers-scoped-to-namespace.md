---
title: "isolated-engine-route-helpers-scoped-to-namespace"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11740
claim: "2026-12-23T02:24:31Z"
assignee: "isolated-engine-route-helpers-scoped-to-namespace"
blocked-by: null
closed-reason: null
---

## Context

trails#11679 makes `packages/trails-tsc/lib/build-views.ts` `routeHelperNames()` return every
engine's named-route helpers. `emitRoutesAugmentation` declares them on all of
`ActionController.Base` / `API`, `IntegrationTest` and `SystemTestCase`, and every view shim gets
them too. Rails mixes an isolated engine's url helpers only into that engine's namespace
(`vendor/rails/v8.1.4.1/railties/lib/rails/engine.rb:414-416`). The host reaches them through the
engine's route proxy (`bukkits.productLinesPath`). So a host controller that calls an engine-only
`productLinesPath` now type-checks and fails at run time.

## Acceptance criteria

- An isolated engine's helpers are declared only on classes under its namespace, and the host
  sees them through the mounted proxy.
- A test shows a host controller calling an engine-only helper fails to type-check, while the
  engine's own controller passes.
