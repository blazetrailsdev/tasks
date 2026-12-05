---
title: "trailmap: drift request test covers POST /push-test and proves a drift raises"
status: draft
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`test/controllers/push-tests-controller.test.ts` uses `controllerTestCase`, which skips the Rack middleware stack. That means `OpenapiDriftCheck` (trailties `lib/rack/openapi-drift-check.ts`) never sees `POST /push-test`, the endpoint whose schema trailmap#249 changed. `test/requests/openapi-drift.test.ts` exercises other routes through the full stack. Also, no test shows that a drifting response fails under `"raise"`. The reviewer asked for that evidence on trailmap#249 (story `trailmap-test-env-raises-on-openapi-drift`, AC3).

## Acceptance criteria

- `test/requests/openapi-drift.test.ts` posts to `/push-test` through the full stack, covering at least the 422 answer for an empty subscription and the 503 answer without VAPID keys, and passes with `openapiDriftCheck = "raise"`.
- One test shows that a response whose body does not match `tmp/openapi.json` makes the request raise `RuntimeError` "OpenAPI drift: …". For example, check a deliberately mismatched schema fixture, or stub a controller answer.
