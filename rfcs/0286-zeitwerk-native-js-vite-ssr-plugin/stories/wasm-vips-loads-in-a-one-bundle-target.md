---
title: "wasm-vips-loads-in-a-one-bundle-target"
status: done
updated: 2026-12-14
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11421
claim: "2026-12-14T03:26:13Z"
assignee: "mini-magick-fails-to-load-in-workerd"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11388. `resolveBundled` (`packages/vite-plugin-trails/lib/plugin.ts`) treats `wasm-vips` as not installed in both one-bundle targets, so `ActiveStorage.VIPS_AVAILABLE` is false (`packages/activestorage/lib/vips.ts`) and the vips variant processor and image analyzer do not work there. Rails: `vendor/rails/v8.1.4.1/activestorage/lib/active_storage/vips.rb`.

- `cloudflare-worker`: the target's conditions pick `wasm-vips`' browser build, which starts a `Worker` at module evaluation, and the single-file bundle evaluates it at load: "Worker is not defined".
- `serverless-lambda`: the Node build (`lib/vips-node.mjs`) reads `vips.wasm` and its sibling `.wasm` files from its own directory. The bundle does not emit them.

## Acceptance criteria

- `serverless-lambda` emits the `.wasm` files beside the bundle and `ActiveStorage.VIPS_AVAILABLE` is true there when `image-processing` and `wasm-vips` are installed; a variant is processed in a test that runs the bundle away from the repo.
- `cloudflare-worker` loads vips from a compiled wasm module import, or the operator rules that it is unavailable in workerd.
- The `CONVERGEABLE` receipt on `WASM_VIPS` and the limit in `packages/trailties/CLAUDE.md` are removed, or narrowed to the ruled case.
