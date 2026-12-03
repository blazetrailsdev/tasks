---
title: "The browser runtime boots from an app image and writes files back to it"
status: in-progress
updated: 2026-12-03
rfc: "0270-browser-app-images"
cluster: null
packages: ["browser-runtime"]
deps: [bake-playground-starter-images, sqlite-wasm-opfs-worker]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11047
claim: "2026-12-03T13:26:38Z"
assignee: "runtime-boots-from-an-app-image"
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
- [ ] The runtime registers `ImageDatabaseTasks` with
      `DatabaseTasks.registerTask(/sqlite/, …)`: it extends
      `SQLiteDatabaseTasks` and overrides `drop` to drop every table except
      `sqlar`, `trails_meta` and `sqlite_*`, keeping the file, so `db:drop`,
      `db:reset` and `db:purge` keep the app's code
- [ ] `host:image` carries an app id; an empty pool whose id is `blog` or
      `library` is filled from `images/<id>.sqlite` with `importDb`
- [ ] At boot, a `trails_meta` `seed_pending` key is acted on before the app
      loads, as the RFC's "Apps and forking" describes (foreign keys off,
      rows deleted, `sqlite_sequence` cleared, `db:seed`, key removed)
- [ ] The runtime refuses an image whose `application_id` is not trails' or
      whose `user_version` it does not know

## Verification

`pnpm playground:smoke` boots both starters from their images; an edit made in
the smoke run is a changed `sqlar` row after reload; `db:reset` from the
console leaves the app's files in place.
