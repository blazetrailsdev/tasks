---
title: "trails-tsc openapi: multipart for uploads, and required only through require"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11032
claim: "2026-12-03T04:26:44Z"
assignee: "barrel-migration-tail"
blocked-by: null
closed-reason: null
---

## Context

Every `requestBody` from `packages/trails-tsc/lib/plugins/openapi.ts` is `{ required: true, content: { "application/json": … } }`.
Rails accepts the same permitted params as form-encoded or multipart, and a
permitted file field (an `ActionDispatch::Http::UploadedFile`, e.g. an
`avatar`) only arrives as `multipart/form-data`. A body whose `require` is
absent is not required.

## Acceptance criteria

- A permitted shape containing an uploaded-file type is emitted under
  `multipart/form-data` with `format: binary` for that field.
- `required` is `true` only when the body is reached through `require`.
- Existing snapshots change only where these rules apply.
