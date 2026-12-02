---
title: "Run the Azure token-credential arm against real Azure"
status: ready
updated: 2026-12-02
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-real
packages: [activestorage]
deps: [activestorage-real-azure-tests, activestorage-azure-token-credential]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

RFC 0265 § "Entra ID" and § "Real backends". The token-credential arm signs
with a user delegation key, which Azurite may not serve, so its only end-to-end
proof is real Azure.

Needs the lane's Entra application to hold Storage Blob Data Contributor and
Storage Blob Delegator on the account.

## Acceptance criteria

- [ ] The lane runs the shared service tests through a configuration with no
      `storage_access_key`, authenticated by the job's OIDC login
- [ ] A user-delegation SAS GET and a direct-upload PUT both succeed
- [ ] A cached delegation key is reused across two `url` calls (one
      `getUserDelegationKey` request)
