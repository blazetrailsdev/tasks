---
title: "playground-dev-server-reloads-during-first-chat-boot"
status: in-progress
updated: 2026-12-24
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11813
claim: "2026-12-24T17:16:05Z"
assignee: "playground-dev-server-reloads-during-first-chat-boot"
blocked-by: null
closed-reason: null
---

## Context

`packages/browser-runtime/vite.ts:321` (`optimizeDeps.include`) and `packages/website/playground/vite.config.ts` (`optimizeDeps.include`) list what Vite pre-bundles for the playground's dev server. Dependencies only chat loads are missing, so with a cold `node_modules/.vite` the first chat boot discovers them late, and Vite re-bundles and reloads every open page in the middle of the boot.

Seen in a local Firefox chat smoke while working on trails#11718:

```text
new dependencies optimized: bcryptjs
optimized dependencies changed. reloading
new dependencies optimized: @aws-sdk/client-s3, @aws-sdk/lib-storage, @aws-sdk/s3-request-presigner
optimized dependencies changed. reloading
```

In a probe with WebKit and Firefox on one dev server, both pages reloaded in the same second. The boot in progress logged `Boot failed: TypeError: Importing a module script failed.` (WebKit) and aborted its module loads (Firefox), then booted again. Each reload costs a whole chat boot, and the playground smoke runs in dev mode. The built bundle is not affected.

No Rails counterpart: this is the playground's dev server.

## Acceptance criteria

- With `packages/website/node_modules/.vite` removed, opening chat in the dev-mode playground logs no `optimized dependencies changed. reloading`.
- The same holds for the blog and bookshelf starters.
- The built bundle's chunks are unchanged.
