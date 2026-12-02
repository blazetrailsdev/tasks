---
rfc: "0000-browser-app-images"
title: "A playground app is one SQLite file, run and forked in the browser"
status: draft
created: 2026-12-02
updated: 2026-12-02
owner: "@deanmarano"
packages:
  - "browser-runtime"
  - "website"
clusters: []
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number at merge. -->

# RFC — A playground app is one SQLite file, run and forked in the browser

## Summary

A trails app in the playground becomes a single SQLite file, an **app image**:
its source files in a standard SQLite Archive (`sqlar`) table, its metadata in
`trails_meta` and the file header, and its own tables beside them. The browser runtime is the primary runtime: it
opens the image from OPFS, serves the app's modules out of it, and writes every
edit back into it. Apps are created from starter images and forked by copying
the file, with or without their data.

## Motivation

Today the playground keeps one app in three places
(`packages/website/playground/src/host/main.ts`,
`packages/browser-runtime/lib/main.ts`):

- source files are a JSON value in `localStorage` (`trails-browser:<example>:files`,
  `host/main.ts:318`), capped at a few megabytes;
- the database is a sql.js file held in memory and exported whole after every
  request (`browser-runtime/lib/main.ts:255`), stored in IndexedDB
  (`host/storage.ts`);
- the two examples are bundled into the page with `import.meta.glob`
  (`host/templates.ts`).

The runtime already has the seams to unify them: `VirtualFs`
(`browser-runtime/lib/vfs.ts`) is an in-memory map with one `onWrite` hook,
trails reads files only through ruby-compat's `FsAdapter`
(`browser-runtime/lib/host.ts`), and the service worker serves each app module
by transpiling it out of the VFS (`browser-runtime/lib/main.ts:194`). Backing
the VFS with a table makes the database file the whole app, which makes an app
something you can copy, fork and export.

## Design

### The image format

An image follows SQLite's own guidance for application file formats
(`sqlite.org/appfileformat.html`). Its files are a standard
[SQLite Archive](https://sqlite.org/sqlar.html) table, so
`sqlite3 app.sqlite -A --list` lists them and `-A --extract` unpacks them:

```sql
CREATE TABLE sqlar(name TEXT PRIMARY KEY, mode INT, mtime INT, sz INT, data BLOB);
CREATE TABLE trails_meta(key TEXT PRIMARY KEY, value TEXT NOT NULL);
```

The runtime writes `data` uncompressed (`sz = length(data)`), which the sqlar
format allows: the wasm build has no `sqlar_compress`, and source files are
small. It reads a compressed row by inflating it with `DecompressionStream`,
so an archive written by `sqlite3 -A` still opens.

The file header identifies the image:

- `PRAGMA application_id = 0x54524C53` (`TRLS`), so a file is recognised as a
  trails app image without opening its tables;
- `PRAGMA user_version = 1`, the image format version.

`trails_meta` keys: `trails` (the framework version the image was written by),
`name`, `open` (the file the editor opens first), `forked_from` and
`forked_hash` (see "Apps and forking").

The runtime adds `sqlar` and `trails_meta` to
`ActiveRecord::SchemaDumper.ignore_tables`
(`packages/activerecord/lib/schema-dumper.ts:35`, already ported), so neither
reaches `db/schema.ts` or the type checker. No activerecord change is needed.
`db:drop`, `db:reset` and `db:purge` keep both tables, so a reset means fresh
data in the same app.

### Storage: OPFS through a SQLite worker

sql.js is replaced, where the browser allows it, by SQLite's official wasm
build (`@sqlite.org/sqlite-wasm`) on its `opfs-sahpool` VFS, which gives
file-backed writes and transactions with no whole-file export. That VFS runs
only in a dedicated Worker, so the database lives in a worker and the runtime's
expo-sqlite shim (`browser-runtime/lib/expo-sqlite-sqljs.ts`, already an async
API) becomes a message client to it.

`opfs-sahpool` holds its pool's access handles exclusively, so a second tab
cannot open a pool another tab holds. Each app is therefore its own pool,
installed under a VFS name and OPFS directory derived from the app's id
(`installOpfsSAHPoolVfs({ name, directory })`), and two tabs on different apps
never contend. A second tab on the same app cannot take its pool: it runs on an
in-memory copy and says nothing it changes is saved, which is the playground's
existing owner rule (`owner` in `host/main.ts`). The app list lives in its own
small pool, `apps`.

Where OPFS is unavailable (iOS Safari before 16.4, Firefox and Safari private
windows), the same shim falls back to in-memory sql.js and the page shows a
banner: this browser cannot save apps; export to keep your work.

### The runtime boots from the image

The host sends `host:image` naming the app; the runtime opens it, fills its
`VirtualFs` from `sqlar`, and `onWrite` upserts or deletes the row.
Framework files the runtime seeds (written with `notify = false`) and `/tmp`
stay out of the table. The runtime is the image's only writer: the editor's
edits arrive as `host:write` messages, and the editor keeps a read-only mirror
of the file list for the tree, Monaco and the type checker. The runtime's
message listener is installed before the app boots, so a file can be fixed
after a failed boot.

### Moving existing playground data

On first load, each example's `localStorage` files (`trails-browser:<example>:files`)
and IndexedDB database (`host/storage.ts`) are combined into one image: the
database bytes become the image, its files are written into `sqlar`, and both
old stores are removed, as `migrateLegacyStorage` already does for older keys.

### Apps and forking

The example picker becomes an app list. The two examples become starter images
baked at build time (migrated and seeded under Node, which the blog already
runs on) and fetched as `.sqlite` files; creating an app copies a starter into
OPFS. **Fork** copies an app's file to a new id, by default with its data;
**Fork code only** keeps `sqlar`, `trails_meta`, the schema,
`schema_migrations` and `ar_internal_metadata`, deletes every row of every
other table, and reruns `db:seed`. Both write `forked_from` (the parent's id)
and `forked_hash` into `trails_meta`. The hash is SHA-256 over the parent's
`sqlar` rows ordered by `name` (each `name`, `NUL`, uncompressed `data`), so it
fingerprints the code alone and a later RFC can show what changed since a fork.
**Export** downloads the image, written by `VACUUM INTO` in the worker so the
file is a consistent snapshot even while the app is running.

## Non-goals

- **Importing an image, or `?image=<url>`:** running an image you did not make
  needs a per-app origin (below); until then app code can read every other app
  in the same origin's OPFS.
- **Per-app origins:** need wildcard-subdomain hosting the website does not
  have; deferred to a follow-up RFC, not yet filed, which also unlocks import.
- **A Node runner (`trails serve app.sqlite`) and deploys:** the browser is the
  primary runtime; a server runner and transactional deploys are a later RFC.
- **A transpile cache table:** measure cold boot from an image first.

## Alternatives considered

- **Keep sql.js and IndexedDB:** whole-file export per request does not scale
  with an app's data and keeps the code/data split in storage.
- **Files in IndexedDB beside the database:** two stores, so a fork or export
  is not one file.
- **SQLite's `opfs` VFS instead of `opfs-sahpool`:** it shares a database
  across tabs, but needs `SharedArrayBuffer`, so the site would have to serve
  COOP/COEP headers to the editor, the runtime iframe and every app page;
  `opfs-sahpool` needs neither and is faster.
- **An opaque-origin sandboxed runtime iframe:** loses the service worker and
  OPFS the runtime depends on.

## Rollout

1. Format and storage — `bake-playground-starter-images`, `sqlite-wasm-opfs-worker`
2. Runtime on the image — `runtime-boots-from-an-app-image`
3. Editor on the image — `editor-writes-through-the-runtime`
4. Apps — `playground-app-list-and-fork`, `export-an-app-image`

## Verification

- An app created from a starter, edited, reloaded and forked keeps its edits
  and rows across the reload and in the fork; a code-only fork keeps the edits
  and holds only seed rows.
- `sqlite3 blog.sqlite -A --list` lists the app's files, `PRAGMA application_id`
  answers `1414679635` (`0x54524C53`), and `db/schema.ts` names neither `sqlar`
  nor `trails_meta`.
- `pnpm playground:smoke` passes on Chromium, Firefox and WebKit; a run whose
  init script removes `navigator.storage.getDirectory` boots on the in-memory
  fallback and shows the banner; a second tab on the same app shows the
  not-saved notice.
- An exported image, opened with the `sqlite3` CLI, passes
  `PRAGMA integrity_check`.
- After the one-time move, no playground key in `localStorage` holds source
  files and IndexedDB holds no playground database.

## Open questions

None open. Resolved:

1. **Table names.** The files table is SQLite's standard `sqlar`, and the
   format version is `PRAGMA user_version`, so only `trails_meta` is a trails
   name.
2. **`db:reset` on an image.** It keeps `sqlar` and `trails_meta`: fresh data,
   same app.

## Changelog

- 2026-12-02: initial RFC
- 2026-12-02: files in a standard `sqlar` table; image identified by
  `application_id` and `user_version`
- 2026-12-02: one `opfs-sahpool` pool per app; moving existing data; the fork
  hash and export snapshot defined; Verification uses only in-scope features
