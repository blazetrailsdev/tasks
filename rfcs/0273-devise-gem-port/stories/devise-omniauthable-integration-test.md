---
title: "devise: port integration/omniauthable_test.rb and the test app's Users::OmniauthCallbacksController"
status: in-progress
updated: 2026-12-30
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps:
  - devise-test-app-initializer-omniauth-providers
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12046
claim: "2026-12-30T00:19:02Z"
assignee: "devise-test-app-initializer-omniauth-providers"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/test/integration/omniauthable_test.rb` (12 tests, lines 48-181)
has no trails counterpart. trails#11641 ported `url_helpers_test.rb`, but left this
file out rather than land empty-bodied skips. Its tests need, beyond the providers
configured by `devise-test-app-initializer-omniauth-providers`:

- `OmniAuth.config.test_mode` / `mock_auth[:facebook]` and `add_camelization`
  (`omniauthable_test.rb:16-33`);
- the test app's `Users::OmniauthCallbacksController`
  (`vendor/devise/v5.0.4/test/rails_app/app/controllers/users/omniauth_callbacks_controller.rb`),
  with `facebook` and `sign_in_facebook`, which `stub_action!` aliases (`:35-46`);
- the provider links in `devise/shared/_links` on `/users/sign_in` (`:151-164`).

## Acceptance criteria

- `packages/devise/test/integration/omniauthable.test.ts` ports all 12 tests under
  their Rails names, as `OmniauthableIntegrationTest`, and they pass.
- The test app's `Users::OmniauthCallbacksController` is ported under
  `packages/devise/test/trails-app/app/controllers/users/`.
