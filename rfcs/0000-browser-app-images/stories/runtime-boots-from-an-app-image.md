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
      `VirtualFs` from `trails_files`
- [ ] `onWrite` upserts or deletes the row; `/tmp` and `notify = false` writes
      stay out
- [ ] The runtime sets `SchemaDumper.ignoreTables` to keep `trails_*` out of
      `db/schema.ts`
- [ ] `db:drop` / `db:reset` / `db:purge` keep the `trails_*` tables (RFC open
      question 2)
- [ ] The runtime refuses an image whose `trails_meta.format` it does not know
