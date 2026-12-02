---
title: "Accept a TokenCredential (Entra ID) in the Azure service"
status: blocked
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-service-object-calls]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 160
priority: null
pr: null
claim: null
assignee: null
blocked-by: "operator ruling: whether trails accepts a TokenCredential (Entra ID) arm Rails does not have (RFC 0265 § Non-goals)"
---

## Context

RFC decision 5 and § "Entra ID" (owner ruling 2026-12-02: accepted). Rails
authenticates by shared key only. This trails extension authenticates with
`DefaultAzureCredential` when the configuration has no `storage_access_key`,
and signs SAS URLs with a user delegation key.

## Acceptance criteria

- [ ] `@azure/identity` is an optional peer and dev dependency, loaded only
      when there is no `storage_access_key`; absent, the error names it
- [ ] A config without `storage_access_key` signs through a user delegation key
- [ ] The delegation key is cached and refreshed before it expires
- [ ] A `nil` expiry raises a named error in token mode
- [ ] Azurite's `getUserDelegationKey` support is checked; a gap is recorded in
      the RFC's § "Emulator gaps" and the signing path is unit-tested instead
- [ ] The new code carries `@noRailsEquivalent PERMANENT` citing this RFC
- [ ] The missing-SDK boot test still passes with both Azure packages removed
- [ ] Shared-key behaviour is unchanged
