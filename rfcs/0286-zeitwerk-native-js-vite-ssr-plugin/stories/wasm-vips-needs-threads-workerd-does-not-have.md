---
title: "wasm-vips-needs-threads-workerd-does-not-have"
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
claim: "2026-12-14T16:24:16Z"
assignee: "wasm-vips-needs-threads-workerd-does-not-have"
blocked-by: null
closed-reason: null
---

## Context

Found while doing `wasm-vips-loads-in-a-one-bundle-target`. Every build `wasm-vips` 0.0.19 ships is compiled with pthreads: `vips-es6.js` starts each thread as `new Worker(new URL("vips-es6.js", import.meta.url))`, `vips-node.mjs` through `node:worker_threads`. In workerd 1.20261203.1 `typeof Worker` is `undefined` and `node:worker_threads`' `Worker` raises `ERR_METHOD_NOT_IMPLEMENTED`. A compiled wasm module import therefore does not help. `resolveBundled` (`packages/vite-plugin-trails/lib/plugin.ts`, `WASM_VIPS`) treats the package as not installed in the Worker target, so `ActiveStorage.VIPS_AVAILABLE` is false there (`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/vips.rb`).

## Acceptance criteria

- The operator rules that vips is unavailable in workerd, and the receipt on `WASM_VIPS` becomes `PERMANENT` against that ruling in `packages/trailties/CLAUDE.md`; or a build of wasm-vips without threads exists and the Worker target loads it, with the exclusion deleted.
