---
title: "lexxy-gallery-variant-transformer-unseated-under-vite"
status: in-progress
updated: 2026-12-15
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11449
claim: "2026-12-15T00:41:38Z"
assignee: "lexxy-gallery-variant-transformer-unseated-under-vite"
blocked-by: null
closed-reason: null
---

## Context

On trails#11445 (an activesupport `core_ext` convergence that touches nothing in activestorage or lexxy), System Tests (chromium) failed in `packages/lexxy/test/system/gallery.system.test.ts`, "GalleryTest > uploading multiple images creates a gallery" (run 49423365367, job 152129830683). The browser logged two 500s, and the dev server printed:

```text
[vite] Internal server error: __vite_ssr_import_7__.Transformers.ImageProcessingTransformer is not a constructor
    at Variation.transformer (packages/activestorage/lib/app/models/active-storage/variation.ts:77:12)
    at packages/activestorage/lib/app/models/active-storage/variation.ts:49:25
    at Notifications.instrument (packages/activesupport/lib/notifications.ts:151:23)
    at Variation.transform (packages/activestorage/lib/app/models/active-storage/variation.ts:48:32)
    at packages/activestorage/lib/app/models/active-storage/variant-with-record.ts:95:14
```

This is the error `variation-transformer-reads-an-unloaded-autoload` (RFC 0262, done) was filed for. trails#11266 worked around it by importing `@blazetrails/activestorage/transformers/image-processing-transformer.js` from `packages/lexxy/test/dummy/config/application.ts`. trails#11441 (`1404498d98`) removed that import, reasoning that `Variation#transform` already awaits `Transformers.loadPath["active_storage/transformers/image_processing_transformer"]()` (`variation.ts:46`) before `transformer()` reads the seat (`variation.ts:77`). The failure above ran on a base that includes `1404498d98`, so under the Vite module runner the awaited import does not always leave `Transformers.ImageProcessingTransformer` seated. Main's run 49410852574 passed System Tests on the same base, so the failure is intermittent.

Rails: `ActiveStorage::Variation#transformer` (`vendor/rails/v8.1.4.1/activestorage/app/models/active_storage/variation.rb`) names `ActiveStorage::Transformers::ImageProcessingTransformer`, autoloaded at `vendor/rails/v8.1.4.1/activestorage/lib/active_storage.rb` (`module Transformers`, `autoload :ImageProcessingTransformer`).

Candidates to rule in or out: the `loadPath` thunk in `packages/activestorage/lib/active-storage.ts:502-507` and the module that `variation.ts` imports `Transformers` from resolving to two module instances under Vite SSR (one seated, one not); `image-processing-transformer.ts` seating its constant on a `Transformers` object reached through a cycle that has not finished evaluating; and the autoload getter in `packages/activesupport/lib/dependencies/autoload.ts` answering `undefined` after the seat was written.

## Acceptance criteria

- Establish which object `image-processing-transformer.ts` seats `ImageProcessingTransformer` on and which object `variation.ts:77` reads, under the lexxy dummy's Vite module runner, and why they differ or why the read runs first.
- Fix it in activestorage or the autoload machinery so that a variant request in a booted application never answers 500 for this reason, with no application-side import of the transformer module. Do not restore the lexxy dummy's workaround import as the fix.
- Add a test that fails before the fix: a variant transform reached with only the application's normal boot imports.
