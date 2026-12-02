---
rfc: "0265-activestorage-azure-service"
title: "Port ActiveStorage's Azure service over the JavaScript SDK"
status: active
created: 2026-12-01
updated: 2026-12-01
owner: "@deanmarano"
packages:
  - activestorage
clusters:
  - as-cloud-azure
  - as-cloud-real
priority: 4
---

# RFC 0265 — Port ActiveStorage's Azure service over the JavaScript SDK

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
(`vendor/rails/v8.0.5.2/activestorage/lib/active_storage/service/azure_storage_service.rb:18-23`)
and removes it in Rails 8.1. That deprecation is about the **Ruby** client: the
`azure-storage-blob` gem is retired by Microsoft and unmaintained. The reason
does not carry over to trails. Microsoft's JavaScript client,
`@azure/storage-blob` (12.34 on 2026-12-01), is current and supported. A trails
application on Azure today has no storage option but Disk.

The port is small: 201 lines of service, 169 lines of tests (9 own tests; both files also `include SharedServiceTests`, 14 more each, so `parity:test` counts 37), and the
Azure arms of three controller test files, all against the 0215 infrastructure
(awaited `Configurator.load`, async `url`, emulator CI lane) that is already done.

## Decisions

1. **Port Azure, superseding 0215 decision 1.** The parity target is Rails
   8.0.5.2, which still ships the service. When the vendored Rails moves to 8.1,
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
5. **Accept Entra ID as a trails extension** (owner ruling, 2026-12-02). Rails
   authenticates by shared key only, and Microsoft recommends disabling
   shared-key access, so a shared-key-only service cannot be used on many
   accounts. A configuration without `storage_access_key` authenticates with
   `DefaultAzureCredential`. See § "Entra ID".
6. **Every cloud service is proved once against its real backend** (owner
   ruling, 2026-12-02), S3 and GCS included. The runs are by hand and their
   results are recorded here. There is no real-backend CI lane: 0215 decision 3
   stands, and the emulator lane stays the only CI proof. See § "Real backends".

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
- **`compose`** keeps Rails' two sizes apart. Reads are 5 MB: `stream`
  (`:169-181`) downloads each source in 5 MB ranges, and Rails sends each read
  chunk to `append_blob_block` (`:131`) as one call. The port does the same,
  one `AppendBlobClient#appendBlock` per read. The old 4 MiB append-block limit
  applied before service version 2022-11-02. `@azure/storage-blob` 12.34 sends
  `x-ms-version: 2026-10-06` (its `SERVICE_VERSION`), where the limit is
  100 MiB, and the SDK has no append-size constant. The peer range is `^12.34`.
  So there is no splitting and no deviation. If Azurite rejects a 5 MB append,
  that is an emulator gap: `activestorage-azure-peer-and-emulator` checks it,
  and a >4 MiB compose test proves the blob is byte-identical.
- **`custom_metadata_headers`** prefixes `x-ms-meta-`, unchanged.
- **Downloads** follow CLAUDE.md § "A String has no encoding tag either":
  `force_encoding(BINARY)` becomes a `Uint8Array`.

### Entra ID

`activestorage-azure-token-credential` implements decision 5. Everything in it
is `@noRailsEquivalent PERMANENT`, and shared-key behaviour does not change.

- **A second optional peer, `@azure/identity`**, amending decision 3. It is
  loaded only when the configuration has no `storage_access_key`, so a
  shared-key application does not need it. Absent, the service raises an error
  naming the package.
- **Object calls** are unchanged: the `BlobServiceClient` takes the token
  credential in place of `StorageSharedKeyCredential`.
- **SAS URLs** are signed with a user delegation key
  (`BlobServiceClient#getUserDelegationKey`, then
  `generateBlobSASQueryParameters(values, key, accountName)`). The identity
  needs the Storage Blob Delegator role as well as a data role.
- **The key is cached** and refreshed before it expires, so `url` does not make
  a round trip per call.
- **A `nil` expiry raises a named error** in token mode. A user delegation key
  lives at most 7 days, so a SAS with no `se` cannot be signed. The shared-key
  no-`se` arm (`activestorage-azure-sas-without-expiry`) is unchanged.
- **Testing.** No real-Azure CI lane (0215 decision 3). The story checks
  whether Azurite's OAuth mode serves `getUserDelegationKey`. If it does not,
  the signing path is unit-tested against a stubbed key and the gap is recorded
  in § "Emulator gaps".

### Real backends

An emulator proves the port against the emulator. Each one has gaps (0215
§ "Emulator gaps" and the section below), and the token-credential arm may have
no emulator at all. The `activestorage-real-*` stories run the same test files
once against AWS, Google Cloud and Azure, to prove the port works there.

- **Run by hand, not in CI.** No workflow job is added;
  `activestorage-azure-token-credential` extends the existing missing-SDK step. The operator
  supplies credentials for a bucket or container in the environment of the
  run, and nothing is stored in the repository or its settings.
- **Configurations come from the environment**, as Rails'
  `SERVICE_CONFIGURATIONS` do. With none set, the suites use the emulators as
  they do today.
- **Emulator skips do not apply.** A `PERMANENT-SKIP` naming an emulator skips
  only on that emulator, so a real run executes the test as Rails wrote it.
- **A test that passes on the emulator and fails on the real backend is a bug in
  the port.** It is fixed or filed, never skipped.
- **Each run is recorded below**: date, SDK version, tests passed, and what it
  found.

| Backend                  | Date | SDK | Result |
| ------------------------ | ---- | --- | ------ |
| S3                       |      |     |        |
| GCS                      |      |     |        |
| Azure (shared key)       |      |     |        |
| Azure (token credential) |      |     |        |

### Registers

`activestorage-azure-permanent-registers` (0215, done) wrote six `AZURE_SERVICE`
rows in `scripts/parity/unported-files/activestorage.ts`. Each is removed by
the story that makes it false, so parity never counts a file as missing:

| Row                                                                             | Removed by                                 |
| ------------------------------------------------------------------------------- | ------------------------------------------ |
| `configurator_test.rb` "azure service is deprecated"                            | `activestorage-azure-service-object-calls` |
| `pattern: azure_storage_service.rb` (the `testFile` half stays, as its own row) | `activestorage-azure-service-object-calls` |
| `azure_storage_service_test.rb`                                                 | `activestorage-azure-service-test`         |
| `azure_storage_public_service_test.rb`                                          | `activestorage-azure-public-service-test`  |
| the three controller arms                                                       | `activestorage-azure-controller-tests`     |

"azure service is deprecated" builds the service offline with a dummy key
and asserts the deprecation (`configurator_test.rb:24-40`). It needs the
service class and no emulator, so it lands with the constructor.

### 0215

0215 is closed and still calls Azure `PERMANENT`. This PR adds a Changelog line
to 0215 pointing here; its decision 1 and Non-goal text stay as the historical
record. The `AZURE_SERVICE` reason string is retired with its last row.

### Emulator gaps

Azurite verifies SAS signatures and Content-MD5 and serves anonymous reads of a
container created with public access, so the expected gaps are fewer than
fake-gcs's. Any gap found is recorded here with a `PERMANENT-SKIP` naming
Azurite, as 0215 does. `signed URL generation` asserts on the account host;
like 0215's "Real hostnames", that test builds a second service with the
development key and no `storage_blob_host`.

- **Content-MD5 mismatch code.** Azurite 3.35 refuses a Put Blob whose
  Content-MD5 does not match with `400 InvalidOperation`, where Azure answers
  `Md5Mismatch` (`azure_storage_service.rb:184-193`), so `handle_errors` cannot
  map it to `IntegrityError`. The shared test "uploading without integrity" is a
  `PERMANENT-SKIP` in both Azure service test files.
- **User delegation SAS.** Azurite 3.35 serves `getUserDelegationKey`, but only
  in OAuth mode (`--oauth basic`), which needs HTTPS with a certificate the
  emulator lane does not have. There it accepts a user delegation SAS signed at
  service version 2025-11-05 or earlier and refuses one signed at 2026-10-06,
  the version `@azure/storage-blob` 12.34 signs with, with
  `403 AuthorizationFailure`. So the token-credential signing path is
  unit-tested against a stubbed key
  (`azure-storage-service.trails.test.ts`), and its proof against Azure is
  `activestorage-real-azure-token-credential-tests`.

## Non-goals

- **The third-party `azure-blob` gem's API.** Rails points users to it; trails
  ports Rails' service, whose configuration (`storage_account_name`,
  `storage_access_key`, `container`, `public`) is what `storage.yml` files use.

- **Real-backend CI lanes:** 0215 decision 3. Decision 6 is a one-time proof.

## Alternatives considered

- **Leave Azure unported (0215 status quo).** Rejected: the deprecation reason is
  Ruby-specific, and Azure users would have no cloud option.
- **Port only after Rails 8.1, as a pure trails extension.** Rejected: 8.0.5.2 still
  has the service and its tests, so parity tooling can check the port now.

## Rollout

1. Infrastructure — `activestorage-azure-peer-and-emulator`
2. Service — `activestorage-azure-service-object-calls`,
   `activestorage-azure-service-urls`
3. Tests — `activestorage-azure-service-test`,
   `activestorage-azure-public-service-test`,
   `activestorage-azure-controller-tests`
4. Entra ID — `activestorage-azure-token-credential`
5. Real backends — `activestorage-real-backend-configurations`, then
   `activestorage-real-s3-tests`, `activestorage-real-gcs-tests`,
   `activestorage-real-azure-tests`, then
   `activestorage-real-azure-token-credential-tests`
6. Deferred — `activestorage-azure-rails-8-1-extension-marker` (at the 8.1
   bump)

## Verification

- `scripts/parity/unported-files/activestorage.ts` holds no Azure row, and no
  cloud-service row at all.
- `parity:api` reports `azure_storage_service.rb` at 100%.
- `parity:test` matches all 37 tests in the two Azure service test files (9
  own, 2 × 14 shared) and the
  Azure arms of the three controller test files, each gap a `PERMANENT-SKIP`
  recorded here.
- With `@azure/storage-blob` absent, `import "@blazetrails/activestorage"` works
  and `service: AzureStorage` raises `Missing service adapter for "AzureStorage"`.
- § "Real backends" records a passing run for S3, GCS and Azure, with no test
  skipped for an emulator gap.

## Open questions

None open. Deferrals, each tracked:

- **Rails 8.1 bump.** `activestorage-azure-rails-8-1-extension-marker`, a
  draft story here, marks the service `@noRailsEquivalent PERMANENT` and moves
  its tests out of the parity count when the vendored Rails reaches 8.1.
  It is a `deps` target that RFC 0191's 8.1 bump ledger must name.
- **Entra ID / managed identity.** Accepted (decision 5).
  `activestorage-azure-token-credential` implements it. It has no Rails
  equivalent, so it is outside this RFC's parity Verification.

Recording an Azurite gap after this RFC is `active`: the story that finds it
adds a bullet to § "Emulator gaps" in the same PR, as 0215 stories did.

## Changelog

- 2026-12-01: initial RFC
- 2026-12-01: review: test counts, register sequencing, compose chunk sizes (no 4 MiB split),
  0215 reconciliation, tracked deferrals
- 2026-12-01: Emulator gaps: Azurite's Content-MD5 mismatch code; nil-expiry SAS
  filed as `activestorage-azure-sas-without-expiry`
- 2026-12-02: owner ruling: Entra ID accepted as a trails extension (decision 5,
  § "Entra ID"); `@azure/identity` is a second optional peer
- 2026-12-02: owner ruling: a one-time proof against real S3, GCS and Azure, run
  by hand with no CI lane (decision 6, § "Real backends"), five
  `activestorage-real-*` stories
- 2026-12-02: Emulator gaps: Azurite's user delegation SAS (checked by
  `activestorage-azure-token-credential`)
