---
title: "Port azure_storage_service_test.rb"
status: draft
updated: 2026-12-01
rfc: "0000-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-service-urls]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`vendor/rails/v8.0.2/activestorage/test/service/azure_storage_service_test.rb`,
7 tests plus the shared service tests. Runs against Azurite.

## Acceptance criteria

- [ ] Every test matches by name; each Azurite gap is a `PERMANENT-SKIP`
      recorded in the RFC
