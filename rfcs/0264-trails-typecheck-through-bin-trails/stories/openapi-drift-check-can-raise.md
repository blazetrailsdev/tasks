---
title: "trailties: openapiDriftCheck can raise on drift, not only log"
status: in-progress
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: [trailties]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11004
claim: "2026-12-02T04:56:39Z"
assignee: "generated-app-build-intermittent-view-ivar-types"
blocked-by: null
closed-reason: null
---

## Context

`OpenapiDriftCheck` (`packages/trailties/src/rack/openapi-drift-check.ts`, mounted by the `action_controller.openapi_drift_check` initializer in `packages/trailties/src/trailties/action-controller.ts`) only logs `OpenAPI drift: <route> <status> at <pointer>` through `logger.warn`. A test suite cannot fail on drift without wrapping `Trails.logger.warn`, which trailmap does in `test/test-helper.ts` (trailmap#228). Rails' own opt-in checks offer a raise mode in the same environment files, e.g. `config.action_controller.raise_on_missing_callback_actions`.

## Acceptance criteria

- [ ] A config option (for example `openapiDriftCheck = "raise"`) makes the middleware raise on drift, not just log it.
- [ ] trailmap's `test/test-helper.ts` logger wrapper is deleted in favour of the option.
