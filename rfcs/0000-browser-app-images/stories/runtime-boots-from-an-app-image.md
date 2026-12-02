---
title: "The browser runtime boots from an app image and writes files back to it"
status: draft
updated: 2026-12-02
rfc: "0000-browser-app-images"
cluster: null
packages: ["browser-runtime"]
deps: [bake-playground-starter-images, sqlite-wasm-opfs-worker]
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/browser-runtime/lib/main.ts:88-115` waits for `host:files` and builds
`VirtualFs` (`lib/vfs.ts`) from a files map. `VirtualFs.onWrite` is the single
write hook; framework seeds are written with `notify = false`.

## Acceptance criteria

- [ ] `host:image` replaces `host:files`: the runtime opens the image and fills
      `VirtualFs` from `sqlar`, inflating any
      compressed row with `DecompressionStream`
- [ ] `onWrite` upserts or deletes the row; `/tmp` and `notify = false` writes
      stay out
- [ ] The runtime sets `SchemaDumper.ignoreTables` to keep `sqlar` and
      `trails_meta` out of `db/schema.ts`
- [ ] `db:drop` / `db:reset` / `db:purge` keep `sqlar` and `trails_meta`
- [ ] The runtime refuses an image whose `application_id` is not trails' or
      whose `user_version` it does not know

## Verification

`pnpm playground:smoke` boots both starters from their images; an edit made in
the smoke run is a changed `sqlar` row after reload.
