---
title: "Port AzureStorageService URLs and direct-upload headers"
status: blocked
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-service-object-calls]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 120
priority: null
pr: trails#10972
claim: "2026-12-01T18:09:03Z"
assignee: "activestorage-azure-service-object-calls"
blocked-by: "nil-expiry SAS arm waits on activestorage-azure-sas-without-expiry; the rest shipped in trails#10972"
---

## Context

`azure_storage_service.rb`: `url_for_direct_upload` :98,
`headers_for_direct_upload` :113, `private_url` :138, `public_url` :149,
`uri_for` :154, `format_expiry` :164, `custom_metadata_headers` :197.

## Acceptance criteria

- [ ] SAS URLs carry Rails' permissions (`rw` direct upload, `r` private) and
      `rscd` / `rsct` on private URLs
- [ ] A `nil` expiry produces no `se` parameter
- [ ] `headersForDirectUpload` is Rails' shape, including `x-ms-blob-type`
