---
title: "trailties-test-configuration-orphans-lib-gaps"
status: draft
updated: 2026-12-06
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps:
  - framework-class-load-hooks-fire-after-app-initializers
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

Left over from `trailties-test-configuration-orphans`: four `vendor/rails/v8.0.5.2/railties/test/application/configuration_test.rb` tests that were ported into `packages/trailties/test/application/configuration.test.ts` and failed on lib behaviour, so they were not shipped.

- `:816` "Use key_generator when secret_key_base is set": `MessageVerifier.new(app.key_generator.generate_key("signed cookie")).verify(body)` raises "Unsupported serialization format". The signed cookie jar (`actionpack/lib/action-dispatch/middleware/cookies.ts` `SignedKeyRotatingCookieJar#commit`) and a default `MessageVerifier` disagree on serializer and/or purpose metadata under `make_basic_app`, which has no `load_defaults`.
- `:4397` "ParamsWrapper is enabled in an upgrade and uses JSON as the format": a `config/initializers/new_framework_defaults_7_0.ts` setting `wrapParametersByDefault = true` arrives after `ActionController::Base`'s on_load hook has already read it (`trailties/lib/trailties/action-controller.ts:128`), so `_wrapperOptions.format` stays `[]`. Probably the same root cause as `framework-class-load-hooks-fire-after-app-initializers`.
- `:4501` "config.active_support.cache_format_version affects Rails.cache when set in an environment file (or earlier)": `Trails.cache.coder` is not the `Coder` a `NullStore.new` builds, so the env-file `cacheFormatVersion = 7.0` is not applied before the cache is built.
- `:4902` "new Active Record connection adapters can be registered as aliases in application initializers": with a `config/database.ts` naming adapter `potato`, `ActiveRecord::Base.lease_connection.pool.db_config.adapter` reads `sqlite3`. Check whether the isolation harness overrides the database config.

## Acceptance criteria

- [ ] All four tests are ported with their Rails names and bodies, and are matched in `pnpm parity:test -- --package trailties`.
- [ ] Lib fixes land with them, or each one is filed separately.
