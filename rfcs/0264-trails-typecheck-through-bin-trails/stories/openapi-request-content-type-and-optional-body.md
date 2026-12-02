---
title: "trails-tsc openapi: multipart for uploads, and required only through require"
status: draft
updated: 2026-12-02
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: openapi
packages: ["trails-tsc"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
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
