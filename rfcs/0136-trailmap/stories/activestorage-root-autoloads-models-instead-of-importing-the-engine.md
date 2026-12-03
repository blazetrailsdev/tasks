---
title: "activestorage root no longer imports the engine"
status: ready
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: ["activestorage"]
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

trails#10927 fixed `Blob.tableName` memoizing as `blobs` by making `packages/activestorage/lib/index.ts` import `./engine.js` ahead of any model. Rails' root file does nothing of the kind: `activestorage/lib/active_storage.rb` requires no `active_storage/engine`, and the models are autoloaded from `app/models` after `ActiveStorage::Engine` has run `isolate_namespace` (`railties/lib/rails/engine.rb:398-403`). The trails root evaluates `Blob` and `VariantRecord` eagerly, and `has_one_attached` reads `ActiveStorage::Blob.table_exists?` inside the class body (`activestorage/lib/active_storage/attached/model.rb:274`). So the class body has to run after the namespace is isolated. As a side effect, every library consumer of the root now also loads `@blazetrails/trailties`.

## Converged shape

The root does not load the engine. A process that wants the namespaced table names loads `@blazetrails/activestorage/engine.js` before the models, as a Rails app loads `ActiveStorage::Engine` before autoloading `ActiveStorage::Blob`. Resolving the models lazily on first access is not possible for ES module named exports: a binding cannot run a synchronous load when it is read, and the engine's `isolateNamespace` is the only source of `tableNamePrefix`.

## Acceptance criteria

- `lib/index.ts` no longer imports `./engine.js`.
- `test/root-import-before-engine.trails.test.ts` loads the engine before the root and still passes under plain node, so `Blob.tableName` answers `active_storage_blobs`.
- Importing the root without trailties loaded does not load `@blazetrails/trailties`.
