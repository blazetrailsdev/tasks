---
title: "Run the Azure suites against real Azure"
status: ready
updated: 2026-12-02
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: [activestorage-real-backend-lane]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC 0265 § "Real backends". The Azure suites run only on Azurite, which answers
a Content-MD5 mismatch with `InvalidOperation` where Azure answers
`Md5Mismatch` (§ "Emulator gaps"), and whose 5 MB `appendBlock` and no-`se` SAS
behaviour may differ from Azure's.

Needs infrastructure in `blazetrailsdev/platform` first: a storage account with
a private and a public container, and an Entra application with a federated
credential for `repo:blazetrailsdev/trails`. The job logs in by OIDC and reads
the account key at run time (`az storage account keys list`), so no key is
stored. Identifiers go in repository variables.

## Acceptance criteria

- [ ] `azure-storage-service.test.ts`, `azure-storage-service.trails.test.ts`,
      `azure-storage-public-service.test.ts` and the Azure arms of the three
      controller test files run against real Azure in the lane
- [ ] "uploading without integrity" runs and gets `IntegrityError`
- [ ] A `compose` over 4 MiB is byte-identical to its sources
- [ ] A private URL signed with no `se` is fetched, and the result is recorded
      in the RFC: Azure accepts it, or the nil-expiry arm needs an owner ruling
- [ ] "signed URL generation" uses the suite's own service, with no second
      service for the hostname
- [ ] Any test that fails on real Azure and passes on Azurite is a bug in the
      port: fixed here or filed as a story, never skipped
