---
title: "Test the transformer load step with @blazetrails/image-processing missing"
status: closed
updated: 2026-12-16
rfc: "0298-activestorage"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: the test landed in trails#11486 (test/transformers/load-steps.trails.test.ts)."
---

## Context

Rails warns at boot when the image_processing gem is missing (`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/engine.rb:110-122`):
`require "image_processing/vips"` in `transformers/vips.rb:9-10` raises a `LoadError` naming `image_processing`, and the
engine's `rescue LoadError` matches `/image_processing/`.

In trails the transformer files' requires run in their `Transformers.loadPath` steps
(`packages/activestorage/lib/active-storage.ts`), which load `active_storage/transformers/image_processing_transformer`
first so a missing `@blazetrails/image-processing` surfaces as that module's own "image_processing gem" `LoadError`
(`packages/activestorage/lib/transformers/image-processing-transformer.ts`). The engine test
(`packages/activestorage/test/engine.trails.test.ts`, "warns instead of raising when the image_processing package is
missing") stubs the whole step with a hand-made `LoadError`, so it does not exercise that real step: in the test process the
engine's boot has already loaded `image_processing_transformer`, and `rbFRequire` caches it.

## Acceptance criteria

- A test runs the real `active_storage/transformers/vips` or `image_magick` load step with `@blazetrails/image-processing`
  unresolvable (for example a subprocess or an isolated module graph where `rbFRequire` has not loaded
  `image_processing_transformer`), and asserts the engine logs Rails' image_processing warning (`engine.rb:117-122`) instead
  of raising.
