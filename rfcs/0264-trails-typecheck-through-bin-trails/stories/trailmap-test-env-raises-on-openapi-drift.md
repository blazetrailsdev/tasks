---
title: "trailmap: the test environment raises on OpenAPI drift through openapiDriftCheck"
status: in-progress
updated: 2026-12-05
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps:
  - trailmap-bumps-to-alpha-carrying-openapi-drift-raise
deps-rfc: []
est-loc: 40
priority: 1
pr: trailmap#249
claim: "2026-12-05T04:33:41Z"
assignee: "trailmap-test-env-raises-on-openapi-drift"
blocked-by: null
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
