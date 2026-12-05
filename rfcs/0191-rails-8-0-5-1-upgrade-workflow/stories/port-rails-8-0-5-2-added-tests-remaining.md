---
title: "port-rails-8-0-5-2-added-tests-remaining"
status: in-progress
updated: 2026-12-05
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11142
claim: "2026-12-05T04:57:31Z"
assignee: "port-rails-8-0-5-2-added-tests-remaining"
blocked-by: null
closed-reason: null
---

## Context

Split from `port-rails-8-0-5-2-tests-the-ledger-missed`. Checked against upstream
v8.0.2 (GitHub `rails/rails@v8.0.2`), these tests were added between v8.0.2 and
v8.0.5.2 and are not yet ported:

- `vendor/rails/v8.0.5.2/activesupport/test/cache/stores/mem_cache_store_test.rb:390-396`
  `test_falls_back_to_default_value_when_client_raises_connection_pool_error`:
  `rescue_error_with` (`mem_cache_store.rb:278-280`) rescues `ConnectionPool::Error`;
  trails' `MemCacheStore#rescueErrorWith` (`packages/activesupport/lib/cache/mem-cache-store.ts:299`)
  has no generic-pool counterpart arm (generic-pool raises a bare `Error` like
  "pool is draining and cannot accept work"). Needs that arm, then the test.
- `railties/test/application/configuration_test.rb`: "ActiveStorage.ffmpeg_allowed_formats
  restricts ffmpeg to common media formats by default" / "can be configured" /
  "can be extended" / "can be disabled"; "config.action_controller.live_streaming_excluded_keys
  configures ActionController::Live"; "renders an exception on pending migration"
  and "… for multiple DBs" (renamed from v8.0.2's "a renders exception on pending migration").
  Port into `packages/trailties/test/application/configuration.test.ts`.
- `railties/test/engine/lazy_route_set_test.rb`: "app lazily loads routes when
  polymorphic_url is called", "polymorphic_url works" →
  `packages/trailties/test/engine/lazy-route-set.test.ts`.
- `railties/test/generators/app_generator_test.rb`: `test_devcontainer_supports_pretend`
  → `packages/trailties/test/generators/app-generator.test.ts`.

## Acceptance criteria

- [ ] Each test above is ported by its Rails name and passes, or is parked with a cited reason
- [ ] `rescueErrorWith` rescues the generic-pool analogue of `ConnectionPool::Error`
