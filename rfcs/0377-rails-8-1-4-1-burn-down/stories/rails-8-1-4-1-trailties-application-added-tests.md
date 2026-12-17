---
title: "rails-8-1-4-1-trailties-application-added-tests"
status: in-progress
updated: 2026-12-17
rfc: "0377-rails-8-1-4-1-burn-down"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11533
claim: "2026-12-17T11:51:09Z"
assignee: "generated-authentication-tests-pass-in-a-generated-app"
blocked-by: null
closed-reason: null
---

## Context

These tests were added upstream between v8.0.5.2 and v8.1.4.1 under `vendor/rails/v8.1.4.1/railties/test/application/`. They are not yet in `packages/trailties/test`. PR trails#11501 (story `rails-8-1-4-1-trailties-application`) ported the ones whose framework reader already exists. Each test below needs a reader or railtie arm that is still missing, or one that has never been checked against the app harness. The sibling 0377 stories that owned those readers are closed.

- `action_text/installation_integration_test.rb` `test_renders_actionable_exception_page_when_action_text_not_installed`
- `active_record_railtie_test.rb`:
  - "continuable jobs raise when checkpointing in a transaction"
  - "filter_attributes include filter_parameters"
  - "filter_paramenters include filter_attributes for an AR::Base subclass"
  - "filter_paramenters include filter_attributes for AR::Base subclasses"
  - "filter_parameters omit Proc and Regexp filter_attributes"
  - "filter_parameters are inherited from AR parent classes"
- `active_storage/analyzers_integration_test.rb`: `test_analyzers_default`, `test_analyzers_empty`, `test_analyzers_not_empty`
- `active_storage/engine_integration_test.rb`:
  - `test_default_transformer_missing_gem_warning`
  - `test_default_transformer_with_gem_no_warning`
  - `test_disabled_transformer_missing_gem_no_warning`
- `bin_ci_test.rb` "bin/ci exists and is executable with default content"
- `configuration_test.rb`:
  - "config.action_dispatch.default_headers can be set in an initializer and is applied to responses"
  - "config.active_record.use_legacy_signed_id_verifier is :generate_and_verify by default for new apps", the three "Rails.application.message_verifiers['active_record/signed_id'] …" tests, and "raises when config.active_record.use_legacy_signed_id_verifier has invalid value"
  - "ActiveRecord.message_verifiers is Rails.application.message_verifiers"
  - "ActiveSupport.parallelize_test_databases can be configured via config.active_support.parallelize_test_databases"
  - "action_controller.logger defaults to Rails.logger", "… can be disabled by assigning nil", "… can be disabled by assigning false"
- `generators_test.rb` "help hides test_unit when using another test_framework": `Rails::Generators.help` does not hide `test_unit` in trails yet. A port printed the `TestUnit:` group.
- `middleware/permission_policy_test.rb` "overriding permissions_policy raises if no global policy configured"
- `rendering_test.rb`:
  - "template content is dumped if rendered inline and a syntax error is encountered"
  - "template content is not dumped when rendered from file and a syntax error is encountered"

"load_defaults 8.1 registers RubyTracker for erb under eager_load" belongs to `rails-8-1-render-tracker-and-finder-order-columns`.

## Acceptance criteria

- Each test above is ported under its Rails name in the matching `packages/trailties/test/application/*.test.ts`, with its framework reader converged.
- A test that cannot be ported is parked as `it.skip` under a `PERMANENT-SKIP:` line citing a CLAUDE.md section.
