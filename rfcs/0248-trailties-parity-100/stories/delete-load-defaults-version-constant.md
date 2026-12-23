---
title: "Delete the invented LOAD_DEFAULTS_VERSION constant"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#11738
claim: "2026-12-23T00:25:01Z"
assignee: "app-package-entries-include-asset-pipeline-entry"
blocked-by: null
closed-reason: null
---

## Context

`packages/trailties/lib/application/configuration.ts:67` exports `LOAD_DEFAULTS_VERSION = "8.1"` under `@noRailsEquivalent PERMANENT`. Rails has no such constant: the current version is always `Rails::VERSION::STRING.to_f` (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/app_generator.rb:274`).

trails#11686 moved the last `lib/` reader, `AppBuilder#configTargetVersion`, onto `toF(Trails.RAILS_VERSION.STRING)`. The only remaining reader is `packages/trailties/test/application/configuration.test.ts`, which calls `application.config.loadDefaults(LOAD_DEFAULTS_VERSION)` in many tests.

The Rails tests make no such call. For example "config.precompile_filter_parameters is true by default for new apps" (`vendor/rails/v8.1.4.1/railties/test/application/configuration_test.rb:701-705`) only runs `app "development"`, because the generated `config/application.rb` already loads the current defaults. The trails test (`configuration.test.ts:471`) adds the `loadDefaults` call.

The constant is also a second hand-kept copy of the version, which a Rails bump can leave stale.

## Acceptance criteria

- [ ] `LOAD_DEFAULTS_VERSION` and its receipt are deleted.
- [ ] Each test that used it matches its Rails body, relying on the generated `config/application.ts` where Rails does. Where Rails does pass a version, the test passes the same one.
