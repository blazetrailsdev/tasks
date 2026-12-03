---
title: "activestorage root resolves its models on first access instead of importing the engine"
status: in-progress
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: ["activestorage"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11045
claim: "2026-12-03T13:16:52Z"
assignee: "activestorage-root-autoloads-models-instead-of-importing-the-engine"
blocked-by: null
closed-reason: null
---

## Context

trails#10927 fixed `Blob.tableName` memoizing as `blobs` by making `packages/activestorage/lib/index.ts` import `./engine.js` ahead of any model. Rails' root file does nothing of the kind: `activestorage/lib/active_storage.rb` requires no `active_storage/engine`, and the models are autoloaded from `app/models` after `ActiveStorage::Engine` has run `isolate_namespace` (`railties/lib/rails/engine.rb:398-403`). The trails root evaluates `Blob` and `VariantRecord` eagerly, and `has_one_attached` reads `ActiveStorage::Blob.table_exists?` inside the class body (`activestorage/lib/active_storage/attached/model.rb:274`). So the class body has to run after the namespace is isolated. As a side effect, every library consumer of the root now also loads `@blazetrails/trailties`.

## Converged shape

The root does not load the engine. Instead, the root no longer evaluates the engine's models when it is imported: `Blob`, `Attachment` and `VariantRecord` (and the other `app/models/active-storage/*` exports) are resolved on first access, the way Rails' autoload resolves them, so their class bodies run after `isolateNamespace` whatever the import order.

## Acceptance criteria

- `lib/index.ts` no longer imports `./engine.js`.
- `test/root-import-before-engine.trails.test.ts` still passes under plain node, so `Blob.tableName` answers `active_storage_blobs`.
- Importing the root without trailties loaded does not load `@blazetrails/trailties`.
