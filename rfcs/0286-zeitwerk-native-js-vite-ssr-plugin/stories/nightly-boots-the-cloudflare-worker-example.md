---
title: "The nightly boots the cloudflare-worker example in workerd"
status: done
updated: 2026-12-14
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11421
claim: "2026-12-14T03:26:13Z"
assignee: "mini-magick-fails-to-load-in-workerd"
blocked-by: null
closed-reason: null
---

## Context

CI builds the Lambda example with `vite build` and serves `GET /posts` from its
output (`.github/workflows/ci.yml:1143-1149`). Nothing does the same for
`examples/cloudflare-worker`: CI only type-checks it, so a Worker bundle that
fails to boot in workerd is not noticed.

trails#11380 checked the Worker by hand under `wrangler dev` with Postgres
(`GET /posts` served, a `POST` without a CSRF token answered 422, one with it
accepted). Three later changes in the same PR were not run in workerd:

- `mountApplication` and the fs overlay moved to
  `packages/vite-server-trails/lib/mounted-files.ts`;
- request bodies reach Rack as a ruby-compat `StringIO` over bytes
  (`packages/vite-server-trails/lib/runtime.ts`);
- `examples/cloudflare-worker/worker/index.ts` awaits the response before it
  clears connections.

## Acceptance criteria

- The merged code's Worker bundle is run in workerd and serves `GET /posts` and
  a form `POST` with a CSRF token; anything broken is fixed.
- The nightly job that builds the Lambda example also builds the Worker example
  and requests `GET /posts` from it in workerd (`wrangler dev` or Miniflare)
  against Postgres, and fails on a non-200.
