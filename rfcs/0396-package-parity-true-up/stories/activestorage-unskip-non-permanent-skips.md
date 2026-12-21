---
title: "activestorage: un-skip 5 non-permanent skipped tests"
status: ready
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: activestorage-tests
packages:
  - "activestorage"
deps:
  - gcs-signed-get-content-type-tests-run-against-real-gcs
  - gcs-iam-client-authorization-writer
deps-rfc: []
est-loc: 75
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

These `it.skip`/`test.skip` calls carry no `PERMANENT-SKIP` marker, so they count against parity (`parity:test --package activestorage` on `3d2c9df2a7`).

- `service/gcs_service_test.rb → packages/activestorage/test/service/gcs-service.test.ts:`
  - L251: upload with content_type and content_disposition
  - L277: upload with content_type
  - L347: update custom_metadata
  - L447: default IAM client ADC
  - L463: overridden IAM client credentials

## Acceptance criteria

- [ ] Implement each test (and the source it needs), or, if Node genuinely cannot express it, mark it `PERMANENT-SKIP` with a runtime-facts reason.
- [ ] `pnpm parity:test --package activestorage` shows no non-permanent skips in these files.
