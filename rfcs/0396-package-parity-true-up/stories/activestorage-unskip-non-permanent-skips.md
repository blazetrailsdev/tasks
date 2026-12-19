---
title: "activestorage: un-skip 5 non-permanent skipped tests"
status: blocked
updated: 2026-12-19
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
claim: "2026-12-19T17:46:48Z"
assignee: "activestorage-unskip-non-permanent-skips"
blocked-by: "duplicates two tracked stories: the 3 content-type tests wait on gcs-signed-get-content-type-tests-run-against-real-gcs (operator decision: real GCS credentials as a CI secret, since fake-gcs-server always applies response-content-type), and the 2 IAM tests wait on gcs-iam-client-authorization-writer (iamClient needs a writable authorization, plus ADC/gsaEmail in the emulator config)"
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
