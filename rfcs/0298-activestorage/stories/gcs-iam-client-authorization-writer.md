---
title: "gcs-iam-client-authorization-writer"
status: in-progress
updated: 2026-12-19
rfc: "0298-activestorage"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11584
claim: "2026-12-19T21:16:41Z"
assignee: "gcs-iam-client-authorization-writer"
blocked-by: null
closed-reason: null
---

## Context

Rails v8.1.4.1 adds `GCSService#iam_client` (`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/service/gcs_service.rb:143-149`):
an `IAMCredentialsService` whose `authorization` defaults to `Google::Auth.get_application_default([iam scope])` and is
writable (`ActiveStorage::Blob.service.iam_client.authorization = ...`). Two tests pin it
(`vendor/rails/v8.1.4.1/activestorage/test/service/gcs_service_test.rb:255-284`): "default IAM client ADC" asserts the
OAuth token endpoint is requested when signing; "overridden IAM client credentials" sets `iam_client.authorization = {}`
and asserts it is not.

trails' `iamClient()` (`packages/activestorage/lib/service/gcs-service.ts`) returns a google-auth-library `GoogleAuth`,
which has no `authorization` writer: credentials are fixed at construction and resolved lazily at the first request. So the
override test has no Rails-facing API to call, and the ADC test needs application default credentials the emulator setup
does not provide. Both tests are `it.skip` in `packages/activestorage/test/service/gcs-service.test.ts`.

## Acceptance criteria

- `iamClient()` answers an object whose `authorization` can be read and replaced, as Rails' client's can, backed by
  google-auth-library, and `signer`'s signBlob request goes through that authorization.
- Both tests are unskipped: with `fetch` stubbed for `https://oauth2.googleapis.com/token` (google-auth-library's `oauth2TokenUrl`) and the signBlob URL, the
  default client requests the token endpoint and the overridden one does not.
