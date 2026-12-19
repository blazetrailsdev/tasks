---
title: "zeitwerk-port-loader-for-gem"
status: closed
updated: 2026-12-19
rfc: "0369-zeitwerk"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: Loader.for_gem / GemLoader / GemInflector are PERMANENT-not-ported by owner decision trails#9619 (RFC 0213 Non-goals; parity/conventions.ts, packages/zeitwerk/parity.config.ts); Registry.loaderForPackage is the npm-package equivalent a plugin's lib/ uses."
---

## Context

The operator ruled (2026-12-18, bundle `generated-module-wrap-is-not-erasable-syntax`) that a generated Ruby `module Foo … end` is ported directory-as-namespace: no wrapper text, the file's directory names the module. An engine's `app/` already works this way through the main loader. A generated plugin's `lib/` does not: Rails gems load `lib/` with `Zeitwerk::Loader.for_gem`, and `packages/zeitwerk` has no gem loader (`grep -rn "GemLoader\|loaderForGem" packages/zeitwerk/lib` is empty). Without it `lib/bukkits/engine.ts` has no `Bukkits` module to pass to `isolateNamespace` at module evaluation.

Rails/zeitwerk sources (`vendor/zeitwerk/v2.8.1/lib/zeitwerk/`):

- `loader.rb:413-416` `Loader.for_gem(warn_on_extra_files: true)`, `:434-445` `for_gem_extension(namespace)`
- `gem_loader.rb` (`__new` `:14`, `initialize` `:19`, `setup` `:34`, `warn_on_extra_files` `:42`)
- `gem_inflector.rb` (`GemInflector`)
- `registry.rb:77-79` `loader_for_gem` and `@gem_loaders_by_root_file` (`:83`)

trails: `packages/zeitwerk/lib/loader.ts`, `registry.ts`, `inflector.ts`. `caller_locations(1, 1).first.path` becomes a `calledFrom` argument (`import.meta.filename`), as `Engine.register(this, import.meta.dirname)` does.

## Acceptance criteria

- [ ] `Loader.forGem` and `Loader.forGemExtension` ported at their Rails names, taking the caller's root file explicitly.
- [ ] `GemLoader` (`gem-loader.ts`) and `GemInflector` (`gem-inflector.ts`) ported method for method; `Registry.loaderForGem` memoizes by root file.
- [ ] zeitwerk's `test/lib/zeitwerk/test_for_gem.rb` and `test_for_gem_extension.rb` ported for the arms trails supports.
- [ ] A directory under a gem root (`lib/bukkits/`) autovivifies its namespace module seated on `TopLevel`, so `isolateNamespace(Bukkits)` can read it, unblocking `generated-module-wrap-is-not-erasable-syntax`.
