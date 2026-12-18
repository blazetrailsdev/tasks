---
title: "trailties: port the 4 configuration_test.rb tests blocked on load order and harness gaps"
status: blocked
updated: 2026-12-06
rfc: "0248-trailties-parity-100"
cluster: null
packages:
  - trailties
  - actionpack
  - activesupport
deps:
  - isolation-harness-cache-store-is-mem-cache-store
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: "waits on framework-class-load-hooks-fire-after-app-initializers (operator ruling) for :4397/:4902"
closed-reason: null
---

## Context

> 2026-12-18: `:4397` (ParamsWrapper) and `:4902` (adapter aliases) moved to
> `trailties-receipt-load-hook-ruling` under the 2026-12-17 load-hook ruling. This story keeps `:4501` and `:816`;
> `:4501` now waits on `isolation-harness-cache-store-is-mem-cache-store`.

Left over from `trailties-test-configuration-orphans` (trails#11180). Each of these
`vendor/rails/v8.0.5.2/railties/test/application/configuration_test.rb` tests was ported
into `packages/trailties/test/application/configuration.test.ts`, run, and pulled because
it fails on a concrete cause outside the test:

- `:4397` "ParamsWrapper is enabled in an upgrade and uses JSON as the format":
  `ActionController::Base`'s `on_load` hook (`trailties/lib/trailties/action-controller.ts:128`,
  Rails `action_controller/railtie.rb:77`) runs before `config/initializers/new_framework_defaults_7_0.ts`,
  so `wrapParametersByDefault = true` is read too late and `_wrapperOptions.format` is `[]`.
  Blocked on `framework-class-load-hooks-fire-after-app-initializers`.
- `:4902` "new Active Record connection adapters can be registered as aliases in application
  initializers": raises "Database configuration specifies nonexistent 'potato' adapter" because
  the connection is resolved before `config/initializers/*` registers the alias. Rails resolves it
  lazily on first `lease_connection`. Same blocker. Note the test also needs
  `t.switchEnv("DATABASE_URL", undefined, ...)`: the describe's `useInMemoryDatabaseUrl()` sets a URL
  Rails' isolation tests do not.
- `:4501` "config.active_support.cache_format_version affects Rails.cache when set in an environment
  file (or earlier)": the isolation harness sets `cacheStore = ":memory_store"`
  (`packages/trailties/test/support/isolation/abstract-unit.ts:183`) where Rails sets
  `:mem_cache_store` (`railties/test/isolation/abstract_unit.rb:144`). MemoryStore's DupCoder can
  never equal `NullStore.new`'s coder. Converge the harness to `:mem_cache_store`, which needs a
  check that every isolated test still boots without a memcached server.
- `:816` "Use key_generator when secret_key_base is set": the signed cookie written by
  `SignedKeyRotatingCookieJar#commit` (`actionpack/lib/action-dispatch/middleware/cookies.ts`)
  does not verify with `new MessageVerifier(app.keyGenerator().generateKey("signed cookie"))`.
  The verifier raises "Unsupported serialization format". Under `make_basic_app` (no
  `load_defaults`) the cookie serializer and the verifier's default serializer disagree, or
  purpose metadata is embedded. Compare with `cookies.rb` `SerializedCookieJars` and
  `messages/serializer_with_fallback.rb`.

## Acceptance criteria

- [ ] All four tests are ported with their Rails names and bodies, and are matched in `pnpm parity:test -- --package trailties`.
- [ ] Lib fixes land with them, or each one is filed separately.
