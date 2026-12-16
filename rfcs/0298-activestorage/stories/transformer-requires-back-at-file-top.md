---
title: "Move the transformers' requires back to the top of their files"
status: draft
updated: 2026-12-16
rfc: "0298-activestorage"
cluster: null
packages: []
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

Rails' transformer files open with their requires: `vendor/rails/v8.1.4.1/activestorage/lib/active_storage/transformers/vips.rb:9-10`
(`require "image_processing/vips"`) and `transformers/image_magick.rb` (`require_securable_mini_magick!`, `require "image_processing/mini_magick"`).
trails#11486 moved those requires out of `packages/activestorage/lib/transformers/{vips,image-magick}.ts` into the
`Transformers.loadPath` steps in `packages/activestorage/lib/active-storage.ts`, because a single-file worker bundle
(vite-plugin-trails, cloudflare-worker target) evaluates every inlined dynamic import at startup, so a top-level `await` that
raises `LoadError` escaped the engine's `rescue LoadError` (`engine.rb:110-133`).

## Acceptance criteria

- The requires live back at the top of `transformers/vips.ts` / `image-magick.ts`, as in Rails, and the load steps are plain
  `() => import(...)`.
- The worker bundle defers the transformer modules' evaluation to the engine's `rbFRequire` (e.g. vite-plugin-trails keeps a
  dynamic import inside a function as a lazily evaluated chunk), so
  `packages/vite-plugin-trails/test/build.trails.test.ts` "boots the cloudflare-worker bundle where no application file exists"
  still passes and the engine warns about missing wasm-vips.
