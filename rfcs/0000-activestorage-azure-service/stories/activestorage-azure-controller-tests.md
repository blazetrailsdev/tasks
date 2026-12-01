---
title: "Port the Azure arms of the controller tests"
status: draft
updated: 2026-12-01
rfc: "0000-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-service-urls]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`vendor/rails/v8.0.2/activestorage/test/controllers/direct_uploads_controller_test.rb:95-134`,
`blobs/redirect_controller_test.rb:83`,
`representations/redirect_controller_test.rb:152`. The 0215 S3 and GCS
controller stories set the pattern.

## Acceptance criteria

- [ ] The Azure arms run against Azurite and replace the `PERMANENT` records
      0215's `activestorage-azure-permanent-registers` added
