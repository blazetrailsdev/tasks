---
title: "Port AzureStorageService object calls"
status: in-progress
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-peer-and-emulator]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 220
priority: null
pr: trails#10972
claim: "2026-12-01T18:09:03Z"
assignee: "activestorage-azure-service-object-calls"
blocked-by: null
---

## Context

`vendor/rails/v8.0.5.2/activestorage/lib/active_storage/service/azure_storage_service.rb`:
`initialize` :17, `upload` :31, `download` :41, `download_chunk` :56,
`delete` :65, `delete_prefixed` :74, `exist?` :90, `compose` :119,
`blob_for` :158, `stream` :169, `handle_errors` :184. RFC § "SDK mapping".

## Acceptance criteria

- [ ] The constructor emits Rails' deprecation text (decision 2)
- [ ] `BlobNotFound` and `Md5Mismatch` map to `FileNotFoundError` and `IntegrityError`
- [ ] `storage_blob_host` becomes the client URL; absent, the URL is
      `https://${account}.blob.core.windows.net`
- [ ] An unknown constructor option raises a named error
- [ ] `compose` reads 5 MB and appends each read as one block, as Rails does;
      a >4 MiB compose is byte-identical to its sources
- [ ] "azure service is deprecated" (`configurator_test.rb:24`) is ported and
      its row removed
- [ ] The `azure_storage_service.rb` `pattern` is removed; its `testFile` stays
      as its own row for `activestorage-azure-service-test`
