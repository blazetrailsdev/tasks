---
title: "Accept a TokenCredential (Entra ID) in the Azure service"
status: blocked
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-service-object-calls]
deps-rfc: [0215-activestorage-cloud-services]
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: "operator ruling: whether trails accepts a TokenCredential (Entra ID) arm Rails does not have (RFC 0265 § Non-goals)"
---

## Context

RFC § Non-goals. Rails authenticates by shared key only. A trails extension
would accept `DefaultAzureCredential`, with SAS from a user delegation key.
Outside this RFC's Verification; needs an owner ruling before it is ready.

## Acceptance criteria

- [ ] Owner ruling recorded in the RFC
- [ ] A config without `storage_access_key` signs through a user delegation key
- [ ] Shared-key behaviour is unchanged
