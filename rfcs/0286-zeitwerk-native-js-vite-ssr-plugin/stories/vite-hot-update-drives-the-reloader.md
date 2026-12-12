---
title: "A Vite hot update drives the reloader, and module invalidation replaces the ?zeitwerk=N re-import"
status: in-progress
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: reload
packages: ["trailties", "zeitwerk", "activesupport"]
deps: ["plugin-loads-app-code-through-the-module-runner"]
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11380
claim: "2026-12-12T13:35:49Z"
assignee: "node-target-honors-a-partial-no-external"
blocked-by: null
closed-reason: null
---

## Context

Rails' chain: `config.file_watcher`
(`vendor/rails/v8.0.5.2/railties/lib/rails/application/configuration.rb:61`)
marks the app updated; `set_clear_dependencies_hook`
(`application/finisher.rb:184`) has the reloader call
`ActiveSupport::Dependencies.clear`
(`vendor/rails/v8.0.5.2/activesupport/lib/active_support/dependencies.rb:70-80`),
which calls `autoloader.reload`
(`vendor/zeitwerk/v2.7.3/lib/zeitwerk/loader.rb:233`); `unload` (`:154`) runs
`on_unload` (`loader/config.rb:270`), and loading again runs `on_load`
(`loader/config.rb:247`, `loader/callbacks.rb:9`).

trails ports the chain (`packages/trailties/lib/application/finisher.ts:268-320`).
Its two JS-specific parts are the watcher and the re-evaluation: `unload`
bumps `_generation` and installs a Node resolve hook
(`packages/zeitwerk/lib/loader.ts:227-232`,
`core-ext/kernel.ts:23-35`, `packages/ruby-compat/lib/process-adapter.ts:1139-1157`),
and a file is imported again as `?zeitwerk=N` (`kernel.ts:76-77`). Module
records are never evicted (RFC 0213 § "Reload").

## Acceptance criteria

- [ ] In development under the plugin, `config.fileWatcher` is an object with
      `FileUpdateChecker`'s interface that the plugin's `hotUpdate` hook
      feeds. No second watcher runs on the autoload roots.
- [ ] A changed file under a reloadable root reloads on the next request,
      through the reloader. `config.reloadClassesOnlyOnChange = false` still
      reloads on every request.
- [ ] Before the loader's `setup` for the new generation, the modules under
      the reloadable roots are invalidated in the environment's module graph
      and in the runner's evaluated modules, and files are imported through
      the glob table. No reload runs without that invalidation: ActiveSupport's
      own `FileUpdateChecker` is not also watching the roots (RFC § "Phase 0
      findings", point 4). No module id carries `zeitwerk=`, and
      the Node resolve hook is not installed in that process.
- [ ] `on_unload` fires for every unloaded constant before any `on_load` of
      the new generation, and each `on_load` receives the new class. After a
      reload one generation of each class is reachable: an unchanged model's
      superclass is the new `ApplicationRecord`.
- [ ] A changed initializer or `config/application.ts` does not reload, as in
      Rails.
- [ ] Vite does not re-run `config/environment`.
- [ ] Server mode turns reloading back on; the restart notice from
      `plugin-loads-app-code-through-the-module-runner` is removed.
- [ ] A file added while the server runs is in the glob table on the next
      reload.
- [ ] The test starts a Vite server from a vitest file, edits a model, and
      issues two requests.
- [ ] Plain-Node hosts are unchanged: a console `reload!` still reloads by
      generation, and `packages/zeitwerk/test/reload-generation*.trails.test.ts`
      pass unedited.
- [ ] `Loader#reload` and `Loader#unload` keep their ported bodies; what
      changes in `packages/zeitwerk` is `@noRailsEquivalent` code only.

## Notes

A package-shipped engine's models are external to the runner and are not
invalidated. RFC 0142 story `package-engine-models-reload` owns that.
