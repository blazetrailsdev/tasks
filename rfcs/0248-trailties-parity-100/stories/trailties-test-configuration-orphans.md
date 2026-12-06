---
title: "trailties: port the 17 unowned configuration_test.rb misses"
status: in-progress
updated: 2026-12-06
rfc: "0248-trailties-parity-100"
cluster: test-ports
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11180
claim: "2026-12-06T02:24:19Z"
assignee: "module-type-imports-and-instanceof-outside-ruby-compat"
blocked-by: null
closed-reason: null
---

## Context

These `vendor/rails/v8.0.5.2/railties/test/application/configuration_test.rb` tests are Miss on trails main `5bb6d51256`. No open
story owns them, and the stories that listed some of them are done. Port them into
`packages/trailties/test/application/configuration.test.ts` with Rails names and bodies:

- `:816` Use key_generator when secret_key_base is set
- `:2312` the five `config.autoload_lib` / `autoload_lib_once` "adds lib to the expected paths"
  variants (array, empty array, scalar, nil ignore)
- `:4397` ParamsWrapper is enabled in an upgrade and uses JSON as the format
- `:4501` config.active_support.cache_format_version affects Rails.cache when set in an environment file (or earlier)
- `:4902` new Active Record connection adapters can be registered as aliases in application initializers
- `:4923` In development mode, config.active_record.query_log_tags_enabled is true by default
- `:4932`-`:4960` the seven "active job adapter …" tests (async in development and production,
  overridden via application.rb and via environment config, `:test` in test). These may hit the eager
  `ActiveJob::Base` load noted in `trailties-active-record-load-hook-runs-at-first-base-reference`.
- `:4978` config.action_controller.live_streaming_excluded_keys configures ActionController::Live

## Acceptance criteria

- [ ] All 17 tests are matched in `pnpm parity:test -- --package trailties`.
- [ ] Lib fixes land in the same PR, or are filed with `pnpm tasks new` if over the LOC ceiling.
- [ ] No new `it.skip` without a `PERMANENT-SKIP:` receipt naming a CLAUDE.md section.
