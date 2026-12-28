---
title: "generated-app-gets-vips-backend-with-image-processing"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:16:52Z"
assignee: "generated-app-gets-vips-backend-with-image-processing"
blocked-by: null
closed-reason: null
---

# A generated app gets the vips backend with image-processing (ruby-vips dependency)

## Context

`gem "image_processing"` brings in `ruby-vips` and `mini_magick` by itself (`vendor/image_processing/v1.14.0/image_processing.gemspec:22-23`, `add_dependency`). In trails, `wasm-vips` is only an optional peer of `@blazetrails/image-processing` (`packages/image-processing/package.json:46-55`), and the app generator does not add it (`packages/trailties/lib/generators/app-base.ts`, `TRAILS_PACKAGES`, which has listed `@blazetrails/image-processing` since trails#11542). So a fresh `trails new` app boots with the warning "Generating image variants with libvips requires the ruby-vips gem" and gets no vips transformer.

## Acceptance criteria

- [ ] A generated app that keeps Active Storage can load the vips transformer at boot without the ruby-vips warning, because `wasm-vips` reaches it through image-processing the way `ruby-vips` reaches Rails through the gemspec.
- [ ] A test covers the generated app's dependency on `wasm-vips`.
