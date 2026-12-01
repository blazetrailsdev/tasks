---
title: "activestorage-azure-sas-without-expiry"
status: in-progress
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10980
claim: "2026-12-01T19:28:01Z"
assignee: "activestorage-azure-missing-sdk-boot-load-bearing"
blocked-by: null
closed-reason: null
---

## Context

`vendor/rails/v8.0.5.2/activestorage/lib/active_storage/service/azure_storage_service.rb:164-166`:
`format_expiry` answers `nil` for a nil `expires_in`, and the gem's
`SharedAccessSignature#signed_uri` then signs a SAS with no `se` parameter.
`@azure/storage-blob`'s `generateBlobSASQueryParameters` raises `RangeError`
("Must provide 'permissions' and 'expiresOn'") without `expiresOn` or an
`identifier`, so trails' `formatExpiry` (`packages/activestorage/lib/service/azure-storage-service.ts`)
answers a `Date` or `undefined` and the nil arm raises instead of signing.
It also skips Rails' `iso8601` string (receipted `@missingRailsCall iso8601`).

## Acceptance criteria

- [ ] A nil `expiresIn` signs a SAS with no `se` parameter (string-to-sign built
      as the SDK builds it, signed with `StorageSharedKeyCredential#computeHMACSHA256`,
      wrapped in the SDK's exported `SASQueryParameters`)
- [ ] `formatExpiry` returns Rails' iso8601 string or `null`; the receipt is removed
- [ ] A test asserts a nil-expiry private URL has no `se=`
