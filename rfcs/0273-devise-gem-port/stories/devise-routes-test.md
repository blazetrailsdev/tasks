---
title: "devise: port routes_test.rb and the fixture app's routes"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: devise-tests
packages: ["devise"]
deps: [devise-routes, devise-test-rails-app]
deps-rfc: []
est-loc: 650
priority: null
pr: trails#11361
claim: "2026-12-11T16:18:53Z"
assignee: "devise-generators"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/test/routes_test.rb` (276) against `test/rails_app/config/routes.rb`
(130).

`vendor/devise/v5.0.4/test/mapping_test.rb` (136, 21 tests) moved here from
`devise-mapping-and-models-dsl`: every test reads `Devise.mappings[:user]`,
`[:admin]`, `[:publisher_account]`, `[:skip_admin]`, `[:sign_out_via_*]` or
`[:manager]`, which only `devise_for` in the fixture routes creates, and
`devise-routes` depends on that story, so it could not own the test.
`packages/devise/test/devise.trails.test.ts` ("Devise::Mapping") covers the
class without the app in the meantime.

## Acceptance criteria

- Fixture routes mirrored; every routes test ported and passing.
- `packages/devise/test/mapping.test.ts` ports `mapping_test.rb` with test names
  verbatim against the mirrored routes, and the "Devise::Mapping" assertions in
  `devise.trails.test.ts` that it now covers are deleted.
