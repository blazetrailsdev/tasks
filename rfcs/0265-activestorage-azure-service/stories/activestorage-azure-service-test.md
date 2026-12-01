---
title: "Port azure_storage_service_test.rb"
status: in-progress
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-service-urls]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 150
priority: null
pr: trails#10972
claim: "2026-12-01T18:09:03Z"
assignee: "activestorage-azure-service-object-calls"
blocked-by: null
---

## Context

`vendor/rails/v8.0.5.2/activestorage/test/service/azure_storage_service_test.rb`,
7 own tests plus 14 from `SharedServiceTests`: 21. Runs against Azurite.

## Acceptance criteria

- [ ] All 21 tests match by name
- [ ] Each Azurite gap is a `PERMANENT-SKIP` naming Azurite, with a bullet in
      the RFC's § "Emulator gaps" in the same PR
- [ ] "signed URL generation" uses a second service without `storage_blob_host`
- [ ] The `azure_storage_service_test.rb` row is removed
