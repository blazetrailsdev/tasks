---
title: "devise_invitable: port the test/rails_app fixture app onto the devise test-app boot"
status: in-progress
updated: 2026-12-22
rfc: "0387-devise-invitable-gem-port"
cluster: invitable-tests
packages: ["devise-invitable"]
deps: ["devise-invitable-package-setup"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11727
claim: "2026-12-22T21:09:48Z"
assignee: "devise-invitable-test-rails-app"
blocked-by: null
closed-reason: null
---

## Context

`test/rails_app/**` (777 lines): models `User` (66), `Admin` (20),
`Octopussy` (15); five controllers; `config/initializers/devise.rb` (253);
`config/routes.rb` (11); migrations `20100401102949_create_tables.rb`,
`20261103170000_add_options_to_users.rb`. `test/test_helper.rb`,
`integration_tests_helper.rb` (47), `model_tests_helper.rb` (34),
`test/orm/active_record.rb` (12). Precedent: `devise-test-rails-app`.

## Acceptance criteria

- [ ] Fixture app boots on the devise port's test-app boot; models and tables
      match upstream names exactly.
- [ ] Capybara DSL calls resolve through the devise integration-session helper;
      mocha stubs are `vi.spyOn` (RFC § Design 4).
- [ ] `test/lazy_loading_test.rb` (1) ported and passing as the smoke test.
