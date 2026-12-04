---
title: "trailmap: the test environment raises on OpenAPI drift through openapiDriftCheck"
status: blocked
updated: 2026-12-04
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps:
  - trailmap-bumps-to-alpha-carrying-openapi-drift-raise
deps-rfc: []
est-loc: 40
priority: 1
pr: null
claim: "2026-12-04T17:27:23Z"
assignee: "trailmap-test-env-raises-on-openapi-drift"
blocked-by: "waiting on an @blazetrails/* npm release past 0.1.0-alpha0.6: trailmap (e09d1c0) now installs @blazetrails/trailties 0.1.0-alpha0.6 from npm, whose dist/rack/openapi-drift-check.js has no 'raise' action; trails main has it (packages/trailties/lib/rack/openapi-drift-check.ts:110)"
closed-reason: null
---

## Context

`openapi-drift-check-can-raise` added a raise mode to trailties' drift check:
`config.actionController.openapiDriftCheck = "raise"` makes `OpenapiDriftCheck`
(`packages/trailties/lib/rack/openapi-drift-check.ts`) raise a `RuntimeError`
with the `OpenAPI drift: <route> <status> at <pointer>` message, where `true`
or `"log"` only calls `logger.warn`. The option is read by the
`action_controller.openapi_drift_check` initializer in
`packages/trailties/lib/trailties/action-controller.ts`.

trailmap still fails its suite on drift by wrapping `Trails.logger.warn` in
`test/test-helper.ts:83-91` (trailmap#228), and `config/environments/test.ts:35`
sets `openapiDriftCheck = true`. trailmap pins published `@blazetrails/*`
alphas; trailmap#240 moved it to `0.1.0-alpha0.7`, which contains trails#11004,
so the option is available today. This half of the acceptance criteria was
split out of `openapi-drift-check-can-raise`.

## Acceptance criteria

- [ ] trailmap is on an `@blazetrails/*` alpha that includes the `"raise"`
      option (`0.1.0-alpha0.7` or later).
- [ ] `config/environments/test.ts` sets
      `config.actionController.openapiDriftCheck = "raise"`.
- [ ] The `Trails.logger.warn` wrapper in `test/test-helper.ts` is deleted, and
      the suite still fails on a response that drifts from `tmp/openapi.json`.
