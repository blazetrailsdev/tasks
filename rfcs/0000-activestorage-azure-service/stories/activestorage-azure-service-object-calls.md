---
title: "Port AzureStorageService object calls"
status: draft
updated: 2026-12-01
rfc: "0000-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-peer-and-emulator]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 220
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`vendor/rails/v8.0.2/activestorage/lib/active_storage/service/azure_storage_service.rb`:
`initialize` :17, `upload` :31, `download` :41, `download_chunk` :56,
`delete` :65, `delete_prefixed` :74, `exist?` :90, `compose` :119,
`blob_for` :158, `stream` :169, `handle_errors` :184. RFC § "SDK mapping".

## Acceptance criteria

- [ ] The constructor emits Rails' deprecation text (decision 2)
- [ ] `BlobNotFound` and `Md5Mismatch` map to `FileNotFoundError` and `IntegrityError`
- [ ] `compose` streams into an append blob within the append-block cap
- [ ] The Azure rows leave `unported-files/activestorage.ts` and the
      `azure service is deprecated` skip in `configurator.test.ts` is ported
