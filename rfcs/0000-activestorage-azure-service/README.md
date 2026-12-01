---
rfc: "0000-activestorage-azure-service"
title: "Port ActiveStorage's Azure service over the JavaScript SDK"
status: draft
created: 2026-12-01
updated: 2026-12-01
owner: "@deanmarano"
packages:
  - activestorage
clusters:
  - as-cloud-azure
---

# RFC — Port ActiveStorage's Azure service over the JavaScript SDK

## Summary

Port `ActiveStorage::Service::AzureStorageService` into
`@blazetrails/activestorage` at `src/service/azure-storage-service.ts`, over
`@azure/storage-blob` as an optional peer, with its two Rails test files and the
Azure controller arms running in CI against Azurite. This reverses RFC
`0215-activestorage-cloud-services` decision 1 and its Azure non-goal. Every
other 0215 decision applies unchanged.

## Motivation

0215 left Azure out because Rails deprecates
`AzureStorageService`
(`vendor/rails/v8.0.2/activestorage/lib/active_storage/service/azure_storage_service.rb:18-23`)
and removes it in Rails 8.1. That deprecation is about the **Ruby** client: the
`azure-storage-blob` gem is retired by Microsoft and unmaintained. The reason
does not carry over to trails. Microsoft's JavaScript client,
`@azure/storage-blob` (12.34 on 2026-12-01), is current and supported. A trails
application on Azure today has no storage option but Disk.

The port is small: 201 lines of service, 169 lines of tests (9 tests), and the
Azure arms of three controller test files, all against the 0215 infrastructure
(awaited `Configurator.load`, async `url`, emulator CI lane) that is already done.

## Decisions

1. **Port Azure, superseding 0215 decision 1.** The parity target is Rails
   8.0.2, which still ships the service. When the vendored Rails moves to 8.1,
   the service stays as a trails-only extension, marked
   `@noRailsEquivalent PERMANENT` at that bump, not deleted.
2. **Keep Rails' deprecation warning verbatim.** The constructor calls
   `ActiveStorage.deprecator.warn` with Rails' text (`:18-23`), as parity
   requires. Silencing it is the application's choice through the deprecator,
   as in Rails.
3. **One optional peer, `@azure/storage-blob`**, loaded by a top-level import
   in `azure-storage-service.ts`, as 0215 § "Configurator" sets out. A missing
   SDK raises `Missing service adapter for "AzureStorage"`.
4. **The emulator is Azurite** (`mcr.microsoft.com/azure-storage/azurite`),
   started with `docker run` in the existing cloud-emulator lane, using its
   well-known development account key. No Azure credentials in CI (0215
   decision 3).

## Design

### SDK mapping

| Rails (`azure-storage-blob`)                        | JS (`@azure/storage-blob`)                                              |
| --------------------------------------------------- | ----------------------------------------------------------------------- |
| `BlobService.create(storage_account_name:, …key:)`  | `new BlobServiceClient(url, new StorageSharedKeyCredential(name, key))` |
| `SharedAccessSignature#signed_uri(…, service: "b")` | `generateBlobSASQueryParameters({…}, credential)` appended to the URL   |
| `create_block_blob(…, content_md5:)`                | `BlockBlobClient#upload` with `blobHTTPHeaders.blobContentMD5`          |
| `get_blob(…, start_range:, end_range:)`             | `BlobClient#download(offset, count)`, body read to a `Uint8Array`       |
| `get_blob_properties` / `HTTPError`                 | `BlobClient#getProperties` / `RestError`                                |
| `list_blobs(prefix:, marker:)` + `delete_blob`      | `ContainerClient#listBlobsFlat({ prefix })` + `deleteBlob`              |
| `create_append_blob` + `append_blob_block`          | `AppendBlobClient#create` + `appendBlock`                               |
| `generate_uri("#{container}/#{key}")`               | `ContainerClient#getBlockBlobClient(key).url`                           |
| `HTTPError#type` `BlobNotFound` / `Md5Mismatch`     | `RestError#code` `BlobNotFound` / `Md5Mismatch`                         |

Notes a porter would otherwise rediscover:

- **Constructor options.** `**options` passed to `BlobService.create` include
  `storage_blob_host`, which Rails' test configuration uses for an emulator.
  The port maps `storage_blob_host` to the client URL; absent, the URL is
  `https://${account}.blob.core.windows.net`. Other options are rejected with a
  named error, not silently dropped.
- **SAS signing is sync** in the JS SDK given a shared key, but `url` and
  `url_for_direct_upload` stay async per 0215 decision 5.
- **`format_expiry`** produces an ISO string; the SAS API takes a `Date`, so the
  port passes `expiresOn` and Rails' `nil` (no expiry) arm passes none.
- **`compose`** streams each source in 5 MB chunks into an append blob, as
  Rails does, awaiting each `appendBlock`. An append block is capped at 4 MiB
  in the current service version, so chunks are split to that cap; this is a
  documented deviation in a comment, not a behavioural one.
- **`custom_metadata_headers`** prefixes `x-ms-meta-`, unchanged.
- **Downloads** follow CLAUDE.md § "A String has no encoding tag either":
  `force_encoding(BINARY)` becomes a `Uint8Array`.

### Registers

`activestorage-azure-permanent-registers` (0215, done) recorded the two Azure
rows in `scripts/parity/unported-files/activestorage.ts` as `PERMANENT`, and
parked `azure service is deprecated` in `configurator.test.ts`. This RFC removes
those rows and that skip as the files land.

### Emulator gaps

Azurite verifies SAS signatures and Content-MD5 and serves anonymous reads of a
container created with public access, so the expected gaps are fewer than
fake-gcs's. Any gap found is recorded here with a `PERMANENT-SKIP` naming
Azurite, as 0215 does. `signed URL generation` asserts on the account host;
like 0215's "Real hostnames", that test builds a second service with the
development key and no `storage_blob_host`.

## Non-goals

- **The third-party `azure-blob` gem's API.** Rails points users to it; trails
  ports Rails' service, whose configuration (`storage_account_name`,
  `storage_access_key`, `container`, `public`) is what `storage.yml` files use.
- **Entra ID / managed-identity auth.** Rails supports only a shared key.
  A follow-up RFC may add a `DefaultAzureCredential` arm as a trails extension.
- **Real-Azure CI lanes:** 0215 decision 3.

## Alternatives considered

- **Leave Azure unported (0215 status quo).** Rejected: the deprecation reason is
  Ruby-specific, and Azure users would have no cloud option.
- **Port only after Rails 8.1, as a pure trails extension.** Rejected: 8.0.2 still
  has the service and its tests, so parity tooling can check the port now.

## Rollout

1. Infrastructure — `activestorage-azure-peer-and-emulator`
2. Service — `activestorage-azure-service-object-calls`,
   `activestorage-azure-service-urls`
3. Tests — `activestorage-azure-service-test`,
   `activestorage-azure-public-service-test`,
   `activestorage-azure-controller-tests`

## Verification

- `scripts/parity/unported-files/activestorage.ts` holds no Azure row, and no
  cloud-service row at all.
- `parity:api` reports `azure_storage_service.rb` at 100%.
- `parity:test` matches all 9 tests in the two Azure service test files and the
  Azure arms of the three controller test files, each gap a `PERMANENT-SKIP`
  recorded here.
- With `@azure/storage-blob` absent, `import "@blazetrails/activestorage"` works
  and `service: AzureStorage` raises `Missing service adapter for "AzureStorage"`.

## Open questions

None. Decisions 1 to 4 are proposed by the owner's request of 2026-12-01.

## Changelog

- 2026-12-01: initial RFC
