---
title: "Port azure_storage_public_service_test.rb"
status: in-progress
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-service-urls]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 60
priority: null
pr: trails#10972
claim: "2026-12-01T18:09:03Z"
assignee: "activestorage-azure-service-object-calls"
blocked-by: null
---

## Context

`vendor/rails/v8.0.5.2/activestorage/test/service/azure_storage_public_service_test.rb`,
2 own tests plus 14 from `SharedServiceTests`: 16, against Azurite's public
container.

## Acceptance criteria

- [ ] All 16 tests match by name
- [ ] "public URL generation" GETs the blob anonymously
- [ ] "direct upload" PUTs through the SAS URL
- [ ] Each Azurite gap is a `PERMANENT-SKIP` with a bullet in the RFC
- [ ] The `azure_storage_public_service_test.rb` row is removed
