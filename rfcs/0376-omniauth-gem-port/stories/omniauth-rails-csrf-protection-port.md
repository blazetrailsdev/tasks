---
title: "omniauth-rails_csrf_protection: port the Railtie and the upstream tests"
status: in-progress
updated: 2026-12-20
rfc: "0376-omniauth-gem-port"
cluster: oa-app
packages: ["omniauth-rails-csrf-protection"]
deps: ["omniauth-rails-csrf-token-verifier", "omniauth-builder-and-developer"]
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11603
claim: "2026-12-20T00:10:16Z"
assignee: "omniauth-failure-endpoint-strategy-examples"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 8. Upstream v2.0.1's `railtie.rb` (12), whose initializer sets
`OmniAuth.config.request_validation_phase = TokenVerifier.new`, and the entry
file `lib/omniauth/rails_csrf_protection.rb` (2). `TokenVerifier` and the package
land with `omniauth-rails-csrf-token-verifier`. Tests:
`test/application_test.rb` (4) and `test/integration_test.rb` (1), with
`test/test_helper.rb` (104) booting a Rails app around `OmniAuth::Builder` and
`provider :developer`.

## Acceptance criteria

- [ ] The package also depends on `@blazetrails/omniauth` and
      `@blazetrails/trailties`.
- [ ] The Railtie's initializer seats `TokenVerifier` as
      `OmniAuth.config.requestValidationPhase`, and OmniAuth's request phase
      awaits it.
- [ ] The 5 upstream tests ported by name and passing; `parity:test` enrolled.
