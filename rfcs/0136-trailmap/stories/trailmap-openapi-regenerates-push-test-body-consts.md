---
title: "trailmap: bump past trails#11137, regenerate push-test's ok consts, fix the stale drift comment"
status: draft
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#249 put `PushTestsController#deliver` back on the Rails `answer(ok, message, status)` helper (`rails/app/controllers/push_tests_controller.rb:72-75`). The OpenAPI generator then typed each body's `ok` as plain `boolean`, so `tmp/openapi.json` (`POST /push-test`, around `:1766-1894`) lost `const: true` on 200 and `const: false` on 410/422/502/503. trails#11137 (story `openapi-json-body-through-a-private-helper`) makes `findRenders` in `packages/trails-tsc/lib/plugins/openapi.ts` bind the json body per call site.

`test/requests/openapi-drift.test.ts:8-10` still says "test/test-helper.ts fails the file on any drift it logs". trailmap#249 deleted that wrapper: the check now raises inside the request (`openapiDriftCheck = "raise"`).

## Acceptance criteria

- Bump `@blazetrails/*` to the first alpha that contains trails#11137.
- Regenerate `tmp/openapi.json` with `pnpm exec trails-tsc-views openapi`. `POST /push-test` has `ok: { const: true }` on 200 and `const: false` on every failure status again.
- Rewrite the `openapi-drift.test.ts:8-10` comment to say the drift check raises inside the request.
