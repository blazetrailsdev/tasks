---
title: "GCS IAM signing failures reach url callers as the original GaxiosError, not SigningError"
status: draft
updated: 2026-12-19
rfc: "0298-activestorage"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`GCSService#signer` (`packages/activestorage/lib/service/gcs-service.ts`, from trails#11584) raises gaxios' `GaxiosError` (with `status`) when the IAM `signBlob` request fails. `@google-cloud/storage` 8.4.0's URL signer catches it and rethrows `SigningError(error.message)` (`build/cjs/src/signer.js:121-126,201-205`), so callers of `url` / `urlForDirectUpload` lose the original error class and its status.

Rails lets the `Google::Apis` error propagate out of `service.url` unchanged: `vendor/rails/v8.1.4.1/activestorage/lib/active_storage/service/gcs_service.rb:215-225` calls `iam_client.sign_service_account_blob`, which raises `Google::Apis::{AuthorizationError,RateLimitError,ClientError,ServerError}` with `status_code` (`google-apis-core-0.16.0/lib/google/apis/core/http_command.rb:233-247`).

## Acceptance criteria

- A failed signBlob reaches the caller of `url` / `urlForDirectUpload` (IAM path) as the original `GaxiosError`, status included, not as `SigningError`. For example, the signer records the error, and the `getSignedUrl` call sites in `privateUrl` / `urlForDirectUpload` rethrow it.
- `gcs-service.trails.test.ts`'s "raises when signBlob answers an error status" asserts the error class and the 403 status.
