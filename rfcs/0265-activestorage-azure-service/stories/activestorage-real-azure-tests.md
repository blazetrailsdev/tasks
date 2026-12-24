---
title: "Prove the Azure suites against real Azure"
status: closed
updated: 2026-12-24
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: [activestorage-real-backend-configurations]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 50
priority: null
pr: null
claim: "2026-12-03T01:26:45Z"
assignee: "activestorage-real-azure-tests"
blocked-by: null
closed-reason: "Nothing left to prove: trails#11486 (merged 2026-12-16, RFC 0377) deleted packages/activestorage/lib/service/azure-storage-service.ts, its tests, Azurite and the @azure/* deps when it followed Rails 8.1; origin/main has no Azure service"
---

## Context

RFC 0265 § "Real backends". The Azure suites run only on Azurite, which answers
a Content-MD5 mismatch with `InvalidOperation` where Azure answers
`Md5Mismatch` (§ "Emulator gaps"), and whose 5 MB `appendBlock` and no-`se` SAS
behaviour may differ from Azure's.

Needs the operator's account name and key for a real storage account with a
private and a public container, in the environment of the run.

## Acceptance criteria

- [ ] `azure-storage-service.test.ts`, `azure-storage-service.trails.test.ts`,
      `azure-storage-public-service.test.ts` and the Azure arms of the three
      controller test files pass against real Azure
- [ ] "uploading without integrity" runs and gets `IntegrityError`
- [ ] A `compose` over 4 MiB is byte-identical to its sources
- [ ] A private URL signed with no `se` is fetched, and the result is recorded
      in the RFC: Azure accepts it, or the nil-expiry arm needs an owner ruling
- [ ] "signed URL generation" uses the suite's own service, with no second
      service for the hostname
- [ ] The run is recorded in the RFC's § "Real backends" table: date, SDK
      version, tests passed, findings
- [ ] Any test that fails on the real backend and passes on the emulator is a
      bug in the port: fixed here or filed as a story, never skipped
- [ ] No workflow file changes, and no credential is committed
