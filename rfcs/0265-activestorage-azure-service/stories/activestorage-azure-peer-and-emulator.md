---
title: "Add @azure/storage-blob as an optional peer and Azurite to the CI lane"
status: in-progress
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: []
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 120
priority: null
pr: trails#10969
claim: "2026-12-01T16:26:38Z"
assignee: "activestorage-azure-peer-and-emulator"
blocked-by: null
---

## Context

Decisions 3 and 4. The 0215 emulator lane starts SeaweedFS and fake-gcs with
`docker run`; Azurite joins it. `SERVICE_CONFIGURATIONS` gains `azure` and
`azure_public`, as Rails' test configuration does.

## Acceptance criteria

- [ ] `@azure/storage-blob` is an optional peer and dev dependency
- [ ] The lane starts Azurite and creates a private and a public container
- [ ] Test configurations `azure` and `azure_public` point at it with the
      development account key, and no secret is in scope
- [ ] The `storage.yml` template's Azure block names the peer
- [ ] Azurite accepts a 5 MB `appendBlock`, or the gap is recorded in the RFC
- [ ] With `@azure/storage-blob` absent, `import "@blazetrails/activestorage"`
      works and `service: AzureStorage` raises
      `Missing service adapter for "AzureStorage"`, in the missing-SDK boot test
