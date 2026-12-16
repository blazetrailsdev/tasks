---
title: "rails-8-1-4-1-trailties-generator-templates"
status: draft
updated: 2026-12-16
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Follow-up to `rails-8-1-4-1-trailties-generators`, which converged the
generator Ruby bodies to v8.1.4.1. These are the v8.1.4.1 template changes
and added app-generator tests that PR did not take on.

- `vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/github/ci.yml.tt`:
  `test` runs `bin/rails <%= "db:test:prepare " unless skip_active_record? %>test`,
  system tests move to their own `system-test` job, the "Install packages"
  step is guarded by `unless ci_packages.empty?`, and `scan_ruby` is guarded by
  `skip_brakeman? && skip_bundler_audit?`. Ours is
  `packages/trailties/lib/generators/trails/app/templates/github/ci.yml.tt`.
- `.../templates/config/deploy.yml.tt`: the image is `<%= app_name %>`, the
  `proxy:` block is commented out, the registry is `server: localhost:5555`,
  `dbc` passes `--include-password`, and `asset_path` is wrapped in
  `unless options.api?`. The commented redis image is `valkey/valkey:8`.
- `vendor/rails/v8.1.4.1/railties/lib/rails/generators/test_unit/authentication/authentication_generator.rb`
  added `create_controller_test_files` (`sessions_controller_test.rb`,
  `passwords_controller_test.rb.tt`), `create_test_helper_files`
  (`session_test_helper.rb.tt`) and `configure_test_helper`. Ours,
  `packages/trailties/lib/generators/test-unit/authentication/authentication-generator.ts`,
  has none of them. Its two changed tests in `authentication_generator_test.rb`
  (`test_authentication_generator`, `..._with_api_flag`) keep their
  `rails.tests.json` ledger rows under this story until these files ship.
- `lib/trailties/test-unit/runner.ts`'s `run` shells out to vitest rather than
  porting `vendor/rails/v8.1.4.1/railties/lib/rails/test_unit/runner.rb`'s `run`.

## Acceptance criteria

- The ci.yml and deploy.yml templates match v8.1.4.1, with the trails
  substitutions already in use (eslint for rubocop, `bin/trails`).
- Port these tests from
  `vendor/rails/v8.1.4.1/railties/test/generators/app_generator_test.rb`:
  `test_ci_workflow_includes_db_test_prepare_by_default`,
  `test_ci_workflow_does_not_include_db_test_prepare_when_skip_active_record_is_given`,
  `test_kamal_deploy_yml_includes_asset_path_for_regular_apps`,
  `test_generated_yml_files_format`, and the vite equivalents of
  `test_esbuild_without_yarn_installed` / `test_bun_without_bun_installed`.
  Also port `test_kamal_deploy_yml_excludes_asset_path_for_api_apps` from
  `api_app_generator_test.rb`.
- Port the test-unit authentication generator's three new methods and their
  templates as integration tests that pass in a generated app. Converge the two
  ledgered authentication tests and delete their `rails.tests.json` rows.
- Converge `runner.ts`'s `run` on `runner.rb`, or file why it cannot be.
