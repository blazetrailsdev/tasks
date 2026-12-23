---
title: "engine-build-boot-loaded-constant-stays-in-manifest"
status: in-progress
updated: 2026-12-23
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11738
claim: "2026-12-23T00:25:01Z"
assignee: "app-package-entries-include-asset-pipeline-entry"
blocked-by: null
closed-reason: null
---

## Context

In an engine, `packages/trailties/lib/commands/build.ts` `perform` requires the dummy app, calls
`autoloaders.main.enableReloading()`, then `buildViews` at the plugin root, which initializes the app
before `buildAutoload` runs (trails#11679). That mirrors `buildAutoload`'s own `enableReloading()`
before it initializes (`packages/trails-tsc/lib/build-autoload.ts`, the `views` arm). Without it,
Zeitwerk records no loaded constant in `toUnload` (`packages/zeitwerk/lib/loader/callbacks.ts:27`),
and `buildManifest` shadows a boot-loaded file as "already defined" (`loader.ts:673-682`). No test
covers a constant that is autoloaded during boot. A direct `constGet` in a dummy initializer raises
`NameError` at that point, so the test needs a reference that runs after `setup_main_autoloader`.
In Rails that is a `to_prepare` or `after_initialize` block
(`vendor/rails/v8.1.4.1/railties/lib/rails/application/finisher.rb`).

## Acceptance criteria

- A test in a generated engine whose dummy app references an engine model during boot shows the
  model's file in `constants.generated.d.ts` and `imports.generated.js` after `bin/trails build`,
  and the test fails without the `enableReloading()` call.
