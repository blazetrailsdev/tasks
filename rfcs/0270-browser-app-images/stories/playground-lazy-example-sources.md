---
title: "Playground example sources load only when an app needs them"
status: in-progress
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11124
claim: "2026-12-04T23:26:25Z"
assignee: "playground-lazy-example-sources"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/src/host/templates.ts` imports every starter's
files with `import.meta.glob(..., { eager: true })` (blog, bookshelf, new), so
each starter's whole source tree is in the host's main chunk and every
visitor downloads it, whichever app they open. The starter _images_
(`images/<name>.sqlite`, built by `scripts/images.ts`) are already lazy: the
runtime fetches one only when an app is opened or created
(`packages/browser-runtime/lib/app-image.ts` `starterUrl` / `fetchImage`).

The host reads the sources synchronously through `templateFiles()`
(`src/host/main.ts`): Reset files and the fallback file set for a starter.
Adding a larger example (Writebook) would put its sources on every first load.

## Acceptance criteria

- [ ] `templates.ts` uses non-eager globs, so each starter's sources are their
      own chunk(s), loaded on first use
- [ ] `templateFiles()` and its callers (Reset files, the starter fallback)
      await the load; nothing reads a starter's files before they resolve
- [ ] A cold load of the blog app fetches no bookshelf or new-starter source
      chunk (assert in `scripts/smoke.mjs` from the page's requests, as the
      phone step already does for Monaco)
- [ ] Main-chunk size drop recorded in the PR body

## Verification

`pnpm playground:smoke` (chromium and webkit) passes, with the request
assertion above.
