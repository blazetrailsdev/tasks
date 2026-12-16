---
title: "Port omniauth-rails_csrf_protection as @blazetrails/omniauth-rails-csrf-protection"
status: draft
updated: 2026-12-16
rfc: "0376-omniauth-gem-port"
cluster: oa-app
packages: ["omniauth-rails-csrf-protection"]
deps: ["vendor-omniauth-rails-csrf-protection-source", "omniauth-in-a-trails-app"]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 8. Upstream v2.0.1 is 91 lib lines:
`lib/omniauth/rails_csrf_protection.rb` (2), `railtie.rb` (12; the initializer
sets `OmniAuth.config.request_validation_phase = TokenVerifier.new`),
`token_verifier.rb` (72), `version.rb` (5). Tests: `test/application_test.rb`
(4 tests) and `test/integration_test.rb` (1), with `test/test_helper.rb` (104)
booting a Rails app. trails tracks Rails 8.1, so only the
`ActionPack.version >= 8.1.a` arm of `token_verifier.rb:17-28` is ported: `config`
delegates to `ActionController::Base.config`, then
`ActionController::RequestForgeryProtection` is included. The `< 8.1` arm
(`ActiveSupport::Configurable`, `undef_method` / `define_method` loop) is a
permanent row.

## Acceptance criteria

- [ ] `packages/omniauth-rails-csrf-protection` exists, published, depending on
      `@blazetrails/omniauth`, `@blazetrails/actionpack`,
      `@blazetrails/trailties`; enrolled in `parity:api` / `parity:test`.
- [ ] `TokenVerifier#call` is `dup._call(env)`; `_call` builds an
      `ActionDispatch::Request` from a copy of `env` and raises
      `ActionController::InvalidAuthenticityToken` unless the awaited
      `isVerifiedRequest()`
      (`packages/actionpack/lib/action-controller/metal/request-forgery-protection.ts:497`)
      answers true. `call` is async and OmniAuth's request phase awaits it.
- [ ] The Railtie's initializer seats `TokenVerifier` as
      `OmniAuth.config.requestValidationPhase`.
- [ ] The 5 upstream tests ported by name and passing; `NOTICE` and a
      `LICENSES.md` row record the MIT license (© 2019 Cookpad Inc.).
