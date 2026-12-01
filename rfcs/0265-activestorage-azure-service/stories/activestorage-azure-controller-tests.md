---
title: "Port the Azure arms of the controller tests"
status: in-progress
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-service-urls]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 120
priority: null
pr: trails#10972
claim: "2026-12-01T18:09:03Z"
assignee: "activestorage-azure-service-object-calls"
blocked-by: null
---

## Context

`vendor/rails/v8.0.5.2/activestorage/test/controllers/direct_uploads_controller_test.rb:95-135`,
`blobs/redirect_controller_test.rb:83`,
`representations/redirect_controller_test.rb:152`. The 0215 S3 and GCS
controller stories set the pattern.

## Acceptance criteria

- [ ] The three Azure tests run against Azurite: "creating new direct upload"
      (Azure class), "showing existing blob stored in azure", "showing existing
      variant stored in azure"
- [ ] Their three rows are removed, and with them the `AZURE_SERVICE` reason
- [ ] Each Azurite gap is a `PERMANENT-SKIP` with a bullet in the RFC
