---
title: "trailmap: the test environment raises on OpenAPI drift through openapiDriftCheck"
status: blocked
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps:
  - trailmap-bumps-to-alpha-carrying-openapi-drift-raise
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: "2026-12-02T13:56:39Z"
assignee: "bun-trails-build-typecheck-sync-rpc-handle-fd"
blocked-by: "waiting on trailmap-bumps-to-alpha-carrying-openapi-drift-raise: trailmap installs published @blazetrails alphas, and 0.1.0-alpha0.5 (the newest) predates the openapiDriftCheck raise option from trails#11004"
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
`test/test-helper.ts` (trailmap#228). trailmap installs trails from vendored
tarballs (`vendor/blazetrails-*.tgz`), so the wrapper can only go once those
tarballs are rebuilt from a trails `main` that carries the option. That is why
this half of the acceptance criteria was split out of
`openapi-drift-check-can-raise`.

## Acceptance criteria

- [ ] trailmap's vendored trails tarballs include the `"raise"` option.
- [ ] `config/environments/test.ts` sets
      `config.actionController.openapiDriftCheck = "raise"`.
- [ ] The `Trails.logger.warn` wrapper in `test/test-helper.ts` is deleted, and
      the suite still fails on a response that drifts from `tmp/openapi.json`.
