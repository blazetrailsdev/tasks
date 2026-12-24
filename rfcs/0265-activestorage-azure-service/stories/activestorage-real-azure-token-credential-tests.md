---
title: "Prove the Azure token-credential arm against real Azure"
status: closed
updated: 2026-12-24
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: [activestorage-real-azure-tests, activestorage-azure-token-credential]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Nothing left to prove, the token-credential arm went with the service: trails#11486 (merged 2026-12-16, RFC 0377) deleted packages/activestorage/lib/service/azure-storage-service.ts, its tests, Azurite and the @azure/* deps when it followed Rails 8.1; origin/main has no Azure service"
---

## Context

RFC 0265 § "Entra ID" and § "Real backends". The token-credential arm signs
with a user delegation key, which Azurite may not serve, so its only end-to-end
proof is real Azure.

Needs an identity in the environment of the run (for example `az login`) that
holds Storage Blob Data Contributor and Storage Blob Delegator on the account.

## Acceptance criteria

- [ ] The shared service tests pass through a configuration with no
      `storage_access_key`
- [ ] A user-delegation SAS GET and a direct-upload PUT both succeed
- [ ] A cached delegation key is reused across two `url` calls (one
      `getUserDelegationKey` request)
- [ ] The run is recorded in the RFC's § "Real backends" table: date, SDK
      version, tests passed, findings
- [ ] Any test that fails on the real backend and passes on the emulator is a
      bug in the port: fixed here or filed as a story, never skipped
- [ ] No workflow file changes, and no credential is committed
