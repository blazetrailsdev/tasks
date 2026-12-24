---
title: "Keep the Azure service as a trails extension at the Rails 8.1 bump"
status: closed
updated: 2026-12-24
rfc: "0265-activestorage-azure-service"
cluster: as-cloud-azure
packages: [activestorage]
deps:
  - activestorage-azure-service-object-calls
  - flip-the-rails-ref-to-v8-1-4-1
deps-rfc: [0191-rails-8-0-5-1-upgrade-workflow]
est-loc: 40
priority: null
pr: null
claim: "2026-12-05T09:22:39Z"
assignee: "activestorage-azure-rails-8-1-extension-marker"
blocked-by: null
closed-reason: "Its blocker (the 8.1 bump) cleared, but there is nothing left to mark: trails#11486 (merged 2026-12-16, RFC 0377) deleted packages/activestorage/lib/service/azure-storage-service.ts, its tests, Azurite and the @azure/* deps when it followed Rails 8.1; origin/main has no Azure service. That went against RFC 0265 decision 1 (keep it as a trails extension), with no recorded ruling found; restoring Azure is an owner decision needing a new story"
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
