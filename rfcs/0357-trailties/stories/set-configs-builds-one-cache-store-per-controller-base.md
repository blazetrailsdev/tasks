---
title: "set_configs builds one cache store per controller base, not one shared store"
status: draft
updated: 2026-12-26
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Rails leaves `config.action_controller.cache_store` as the spec the app wrote and builds a store from it in each `on_load(:action_controller)` run:

- `vendor/rails/v8.1.4.1/actionpack/lib/action_controller/railtie.rb:68` is only `options.cache_store ||= Rails.cache`; the `on_load` block below it sends `cache_store=` to each base.
- `vendor/rails/v8.1.4.1/actionpack/lib/abstract_controller/caching.rb:19-21`: `cache_store=` calls `ActiveSupport::Cache.lookup_store(*store)`.
- `vendor/rails/v8.1.4.1/actionmailer/lib/action_mailer/railtie.rb:30` and its `options.each { |k, v| send("#{k}=", v) }` do the same for mailers.

So with `config.action_controller.cache_store = :memory_store`, `ActionController::Base` and `ActionController::API` each get their own store.

Since trails#11888 the `set_configs` initializers look the store up once, before the hook, and write the built store back into the config:

- `packages/trailties/lib/trailties/action-controller.ts:127`
- the same line in `packages/trailties/lib/trailties/action-mailer.ts` (`action_mailer.set_configs`)

  if (options.cacheStore != null) options.cacheStore = await lookupStore(options.cacheStore);

Two differences from Rails follow, for every spec, not only the async one:

1. `Base` and `API` share one store instance.
2. `config.actionController.cacheStore` reads back as a store, not the spec.

The await exists because `lookupStore` can answer a promise (a `RedisCacheStore` with `pool: false`, several `url`s and `sentinels`), and `cacheStore=` (`packages/actionpack/lib/abstract-controller/caching.ts`) raises for that case. Only that case needs to wait.

Converged shape: the initializer keeps just `options.cacheStore ??= Trails.cache`, and the lookup happens per base inside the `onLoad` block. An async build goes through the `setCacheStore(store)` that trails#11888 added, with its promise awaited by the initializer. An `onLoad` block runs where it is registered for a framework class already loaded (`packages/trailties/CLAUDE.md`, "A framework's load hooks have run by the end of boot"). For a base whose hook runs later, `runLoadHooks` (`packages/activesupport/lib/lazy-load-hooks.ts`) returns the last hook's promise; check that no promise is left without an owner there (docs/porting/promises.md).

## Acceptance criteria

- [ ] With `config.actionController.cacheStore = ":memory_store"`, `ActionController.Base.cacheStore` and `ActionController.API.cacheStore` are different `MemoryStore` instances; the test fails on current main.
- [ ] After boot, `config.actionController.cacheStore` and `config.actionMailer.cacheStore` still hold the configured spec.
- [ ] Neither `set_configs` initializer calls `lookupStore` itself.
- [ ] A store whose build is async still works through both config keys (the `:slow_store` tests in `packages/trailties/test/trailties/action-controller.trails.test.ts` and `action-mailer.trails.test.ts` pass).
- [ ] `pnpm parity:promises` passes.
