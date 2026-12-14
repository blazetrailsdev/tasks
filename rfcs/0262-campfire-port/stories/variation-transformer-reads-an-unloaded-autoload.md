---
title: "variation-transformer-reads-an-unloaded-autoload"
status: in-progress
updated: 2026-12-14
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11441
claim: "2026-12-14T18:56:04Z"
assignee: "electron-writebook-serves-assets-through-vite"
blocked-by: null
closed-reason: null
---

## Context

`ActiveStorage::Variation#transformer` (`vendor/rails/v8.0.5.2/activestorage/app/models/active_storage/variation.rb`, the private `transformer`) names `ActiveStorage::Transformers::ImageProcessingTransformer`, which Rails autoloads (`vendor/rails/v8.0.5.2/activestorage/lib/active_storage.rb:388-389`). trails' `packages/activestorage/lib/app/models/active-storage/variation.ts:77` reads the seat `Transformers.ImageProcessingTransformer`, which is only assigned when `packages/activestorage/lib/transformers/image-processing-transformer.ts:141` has been imported. Nothing in a booted application imports it, so the first variant request answers 500 with `Transformers.ImageProcessingTransformer is not a constructor`.

Found in trails#11266: the lexxy dummy's gallery test hit it in CI, and the dummy now imports `@blazetrails/activestorage/transformers/image-processing-transformer.js` from `packages/lexxy/test/dummy/config/application.ts` as a workaround.

## Acceptance criteria

- A booted application that has `@blazetrails/image-processing` installed serves a variant without any application-side import of the transformer module (the load is an awaited boot step, as root CLAUDE.md § "An adapter file is loaded by an awaited step" does for other optional peers), and without the peer the Rails `LoadError` text is raised.
- The import is removed from `packages/lexxy/test/dummy/config/application.ts` and `packages/lexxy/test/system/gallery.system.test.ts` still passes.
