---
title: "trails-tsc openapi: rescueFrom handlers and rescue_responses contribute error responses"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11042
claim: "2026-12-03T11:11:45Z"
assignee: "materialize-model-declares-drift-over-test-models"
blocked-by: null
closed-reason: null
---

## Context

Most error responses in a Rails app come from `rescue_from`, not from the
action: `ActiveRecord::RecordNotFound` becomes 404 through
`ActionDispatch::ExceptionWrapper`'s `rescue_responses`, and an app's
`rescueFrom(RecordInvalid, { with: "renderUnprocessable" })` renders 422.
`packages/trails-tsc/lib/plugins/openapi.ts` sees neither, so no operation documents its 404 or 422.

## Acceptance criteria

- `rescueFrom` handlers declared on the controller or its ancestors contribute
  their `render`/`head` responses to every action of that controller.
- An action that can raise `RecordNotFound` (calls `find`) gets 404 from the
  default `rescue_responses` mapping when no handler covers it.
- A fixture with `ApplicationController` handlers is covered.
