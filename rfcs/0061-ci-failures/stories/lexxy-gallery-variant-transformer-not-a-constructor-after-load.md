---
title: "lexxy-gallery-variant-transformer-not-a-constructor-after-load"
status: done
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11449
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: null
---

## Context

`GalleryTest > uploading multiple images creates a gallery` (`packages/lexxy/test/system/gallery.system.test.ts`) failed on the System Tests (chromium) lane of trails#11447 (run 49424009921, job 152132207968, 2026-12-14). trails#11447 changes only `scripts/release/registry-check.sh`. The dummy app's variant request returned 500, and Vite logged `Internal server error: __vite_ssr_import_7__.Transformers.ImageProcessingTransformer is not a constructor`. The test then failed on "Unexpected console messages: Failed to load resource: the server responded with a status of 500".

This is the error that `variation-transformer-reads-an-unloaded-autoload` (RFC 0262) reported. trails#11441 closed that story by removing the lexxy dummy's `import "@blazetrails/activestorage/transformers/image-processing-transformer.js"` (`packages/lexxy/test/dummy/config/application.ts`) and relying on `Variation#transform`, which awaits `Transformers.loadPath["active_storage/transformers/image_processing_transformer"]()` (`packages/activestorage/lib/app/models/active-storage/variation.ts:47`) before `transformer()` reads `Transformers.ImageProcessingTransformer` (`:76-80`). The failure is from after that merge.

The seat is assigned at `packages/activestorage/lib/transformers/image-processing-transformer.ts:141`, on the `Transformers` that module imports from `../active-storage.js`. One untested hypothesis: under Vite SSR, the awaited `import()` evaluates a different module instance of `active-storage` from the one `variation.ts` reads, so the seat lands on another object. The failure may also be intermittent, so check this lane's history on main before assuming.

Rails: `vendor/rails/v8.1.4.1/activestorage/lib/active_storage.rb` (the `Transformers` autoload) and `app/models/active_storage/variation.rb`'s private `transformer`.

## Acceptance criteria

- The root cause is identified and fixed in activestorage (not by re-adding an application-side import to the lexxy dummy).
- `pnpm vitest run --project system packages/lexxy/test/system/gallery.system.test.ts` passes, and the System Tests (chromium) lane is green across several runs.
