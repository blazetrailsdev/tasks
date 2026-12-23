---
title: "new_framework_defaults initializer: name and port it for RAILS_VERSION 8.1"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 140
priority: null
pr: trails#11738
claim: "2026-12-23T00:25:01Z"
assignee: "app-package-entries-include-asset-pipeline-entry"
blocked-by: null
closed-reason: null
---

## Context

Rails names the new-defaults initializer after the Rails version. `vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/app_generator.rb:574-578` (`delete_new_framework_defaults`) removes `config/initializers/new_framework_defaults_#{Rails::VERSION::MAJOR}_#{Rails::VERSION::MINOR}.rb`, and the template is `vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/config/initializers/new_framework_defaults_8_1.rb.tt`.

trails uses the trails package version for both:

- `packages/trailties/lib/generators/trails/app/app-generator.ts:922` interpolates `VERSION.MAJOR` / `VERSION.MINOR` (0.1).
- The template is `packages/trailties/lib/generators/trails/app/templates/config/initializers/new-framework-defaults-0-1.ts.tt`. It tells the user to "set the `config.loadDefaults` to `0.1`", and `Configuration#loadDefaults` (`packages/trailties/lib/application/configuration.ts`) has no `0.1` arm, so following it raises `Unknown version "0.1"`.
- Its options are `toTimePreservesTimezone` and `strictFreshness`, which are Rails 8.0's. None of the options of `new_framework_defaults_8_1.rb.tt` is there (`escape_json_responses`, `escape_js_separators_in_json`, `raise_on_missing_required_finder_order_columns`, `action_on_path_relative_redirect`, and the rest of that file).

The operator ruled on 2026-12-21, in `app-template-dummy-app-load-defaults-float-version`, that `Rails::VERSION` maps to `RAILS_VERSION` (`packages/trailties/lib/gem-version.ts`) for `load_defaults`. trails#11686 converged `configTargetVersion` that way; this is the remaining reader.

## Acceptance criteria

- [ ] `deleteNewFrameworkDefaults` builds the name from `Trails.RAILS_VERSION.MAJOR` and `MINOR`.
- [ ] The template is renamed `new-framework-defaults-8-1.ts.tt` and ports the body of `new_framework_defaults_8_1.rb.tt`, option for option, telling the user to set `loadDefaults` to `8.1`.
- [ ] `app:update` writes `config/initializers/new-framework-defaults-8-1.ts`, and a newly generated app has no such file.
