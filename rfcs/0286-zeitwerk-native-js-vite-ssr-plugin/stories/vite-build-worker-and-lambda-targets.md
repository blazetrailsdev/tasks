---
title: "vite build targets cloudflare-worker and serverless-lambda; the examples drop their bundle scripts"
status: in-progress
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: build
packages: ["trailties"]
deps: ["vite-build-emits-a-node-server-entry"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11380
claim: "2026-12-12T13:35:49Z"
assignee: "node-target-honors-a-partial-no-external"
blocked-by: null
closed-reason: null
---

## Context

`examples/cloudflare-worker` builds with `scripts/build.sh`:
`TRAILS_ENV=production node bin/trails build`, then `node bundle.mjs`. Its
`worker/index.ts:18` imports `../.trails/entry.generated.js` and calls
`app.call` per `fetch`. `examples/serverless-lambda` has the same shape
(`serverless/lambda.ts:16`), an esbuild `bundle.mjs`, and `bundle-vite.mjs`, a
Vite SSR build run nightly as a check (`pnpm check:vite`). Both share
`serverless/rack-bridge.ts`.

## Acceptance criteria

- [ ] The plugin takes a `target`. `cloudflare-worker` emits one module with a
      default `fetch` export and nothing external; `serverless-lambda` emits a
      handler module. Each embeds the manifest and views, so the bundle boots
      with no file system.
- [ ] The request ↔ Rack env bridge the two examples share moves into the
      plugin package's runtime entry, which imports no `vite`.
- [ ] `examples/cloudflare-worker` and `examples/serverless-lambda` build with
      `vite build`. Their `bundle.mjs`, `bundle-vite.mjs` and build scripts are
      deleted, and their existing smoke checks pass against the new output.
- [ ] The nightly check that ran `bundle-vite.mjs` runs the example's build
      instead.
- [ ] A target the plugin does not know raises at config time, naming the
      known ones.
