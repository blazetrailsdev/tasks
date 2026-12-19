---
title: "trailties: park the configuration tests ruled out by the 2026-12-17 load-hook ruling"
status: in-progress
updated: 2026-12-19
rfc: "0248-trailties-parity-100"
cluster: receipts
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11575
claim: "2026-12-19T16:05:58Z"
assignee: "plugin-prerelease-generate-runs-npm-despite-skip-install"
blocked-by: null
closed-reason: null
---

## Context

The operator ruled on 2026-12-17 in `packages/trailties/CLAUDE.md`, section "A framework's load hooks have run by the
end of boot (`ActiveSupport.on_load`)". trails keeps loading framework classes eagerly and adds no lazy loader. A
Rails test that needs an `on_load` block to see a value set in `config/initializers/*`, or to fire at a first
reference after boot, is parked as `it.skip` under a `PERMANENT-SKIP:` line citing that section.

These stories were closed under that ruling: `framework-class-load-hooks-fire-after-app-initializers`,
`trailties-action-controller-load-hooks-run-after-app-initializers`, `framework-onload-hooks-see-config-initializers`,
`trailties-active-record-load-hook-runs-at-first-base-reference` and `activestorage-index-import-loads-blob-eagerly`.
Their `vendor/rails/v8.1.4.1/railties/test/application/configuration_test.rb` rows, which were still Miss on trails
`3136611dbf`:

- "ActionController::Base.raise_on_open_redirects can be configured in the new framework defaults"
- "config.action_controller.permit_all_parameters can be configured in an initializer"
- "config.action_controller.always_permitted_parameters can be configured in an initializer"
- "config.action_controller.action_on_unpermitted_parameters can be configured in an initializer"
- "ActionController::Base.raise_on_missing_callback_actions can be configured in the new framework defaults"
- "allows initializer to set active_record_encryption.configuration"
- "ParamsWrapper is enabled in an upgrade and uses JSON as the format"
- "new Active Record connection adapters can be registered as aliases in application initializers"

Before parking each test, confirm that it fails only because the hook fires before `config/initializers`. If a test
fails for another reason, port it.

## Acceptance criteria

- [ ] Each test above is written with its Rails name and body in `packages/trailties/test/application/configuration.test.ts`,
      and parked `it.skip` under `PERMANENT-SKIP:` citing the section, or ported and passing.
- [ ] None of the eight is Miss in `pnpm parity:test -- --package trailties`.
