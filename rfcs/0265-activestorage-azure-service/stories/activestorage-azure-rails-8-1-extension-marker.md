---
title: "Keep the Azure service as a trails extension at the Rails 8.1 bump"
status: draft
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps: [activestorage-azure-service-object-calls]
deps-rfc: [0191-rails-8-0-5-1-upgrade-workflow]
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

Decision 1. Rails 8.1 deletes `azure_storage_service.rb` and its tests. The
port stays. Startable only when the vendored Rails reaches 8.1 (RFC 0191's bump
ledger).

## Acceptance criteria

- [ ] The class carries `@noRailsEquivalent PERMANENT` citing this RFC
- [ ] Its tests are recorded as trails-only, so parity does not report them as
      extra
- [ ] The deprecation warning is kept or dropped by an owner ruling recorded here
