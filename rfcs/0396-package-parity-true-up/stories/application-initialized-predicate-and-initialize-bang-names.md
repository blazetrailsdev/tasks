---
title: "trailties: initialized? ports as isInitialized, Rails.initialize! as initializeBang"
status: in-progress
updated: 2026-12-21
rfc: "0396-package-parity-true-up"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11648
claim: "2026-12-20T23:23:29Z"
assignee: "active-record-set-filter-attributes-initializer-unported"
blocked-by: null
closed-reason: null
---

## Context

Rails' `Rails::Application#initialized?` (`vendor/rails/v8.0.5.2/railties/lib/rails/application.rb`) and `Rails.initialized?` (`railties/lib/rails.rb`, delegated to `application`) are predicates. trails ports them as `initialized()` (`packages/trailties/lib/application.ts:172`, `packages/trailties/lib/trails.ts:148`), a bare name that `parity:api:predicates` (RFC 0156) should read as `isInitialized`. `Rails.initialize!` is likewise ported as `Trails.initialize` (`trails.ts:141`) where the convention is `initializeBang`; `Application#initializeBang` is already correct.

Seen while porting `test_initialize_can_be_called_at_any_time` (`railties/test/application/loading_test.rb:458-466`) in trails#10830.

## Acceptance criteria

- [ ] `Application#initialized` → `isInitialized`, `Trails.initialized` → `isInitialized`, `Trails.initialize` → `initializeBang`, every caller updated.
- [ ] `parity:api:predicates` and `parity:api` clean for those names.
