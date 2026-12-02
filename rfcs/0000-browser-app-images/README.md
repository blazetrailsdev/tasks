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
reaches `db/schema.ts` or the type checker.

`db:drop`, `db:reset` and `db:purge` need one runtime override, because
`SQLiteDatabaseTasks#drop`
(`packages/activerecord/lib/tasks/sqlite-database-tasks.ts:38-43`) deletes the
database file, and `purge` calls `drop`. Deleting the image would delete the
app's code. The runtime registers its own task class for SQLite through Rails'
extension point, `DatabaseTasks.registerTask(/sqlite/, ImageDatabaseTasks)`
(`packages/activerecord/lib/tasks/database-tasks.ts:114`).
`ImageDatabaseTasks` extends `SQLiteDatabaseTasks` and overrides `drop` to
drop every table except `sqlar`, `trails_meta` and SQLite's own `sqlite_*`
tables, leaving the file in place. `create` then finds the file existing and
connects. Nothing in activerecord changes, and a reset means fresh data in the
same app.

### Storage: OPFS through a SQLite worker

sql.js is replaced, where the browser allows it, by SQLite's official wasm
build (`@sqlite.org/sqlite-wasm`) on its `opfs-sahpool` VFS, which gives
file-backed writes and transactions with no whole-file export, and needs no
COOP/COEP headers. That VFS runs only in a dedicated Worker, so the database
lives in a worker and the runtime's expo-sqlite shim
(`browser-runtime/lib/expo-sqlite-sqljs.ts`, already an async API) becomes a
message client to it. The worker handles one statement at a time, so a
database is never read mid-transaction by the worker's own calls.

A pool's OPFS files have opaque names and a pool header, so they are not
database files a page can read directly. Bytes enter a pool through the VFS's
`importDb` and leave it through `exportFile`.

`opfs-sahpool` holds its pool's access handles exclusively: a second tab cannot
open a pool another tab holds. Each app is therefore its own pool, installed
under a VFS name and OPFS directory derived from the app's id
(`installOpfsSAHPoolVfs({ name, directory })`), so tabs on different apps never
contend. A second tab on the same app asks the holder for a copy over a
`BroadcastChannel` named for the app; the holder answers with `exportFile`
bytes, and the second tab runs on them in memory and says nothing it changes is
saved, which is the playground's existing owner rule (`owner` in
`host/main.ts`). If no holder answers within two seconds (its tab is frozen or
closing), the second tab runs on the app's starter image in memory with the
same notice.

The app list is its own small pool, `apps`, holding one table:
`apps(id TEXT PRIMARY KEY, name TEXT NOT NULL, starter TEXT NOT NULL, forked_from TEXT, created_at INTEGER NOT NULL)`.

Per SQLite's persistence docs (`sqlite.org/wasm/doc/trunk/persistence.md`),
`opfs-sahpool` works in browsers released since March 2023: Chromium-based
browsers, Firefox 111 and Safari 16.4, which includes every browser on iOS.
Where it is unavailable (an older browser, or a private window without OPFS),
the shim falls back to in-memory sql.js and the page shows a banner: this
browser cannot save apps; export to keep your work.

### The runtime boots from the image

The host sends `host:image` with the app's id; the runtime opens that app's
pool, fills its `VirtualFs` from `sqlar`, and `onWrite` upserts or deletes the
row. Framework files the runtime seeds (written with `notify = false`) and
`/tmp` stay out of the table. The runtime is the image's only writer: the
editor's edits arrive as `host:write` messages, and the editor keeps a
read-only mirror of the file list for the tree, Monaco and the type checker.
The runtime's message listener is installed before the app boots, so a file
can be fixed after a failed boot.

Until the app list exists, each example is an app whose id is its example name,
`blog` or `library`. When the runtime is asked for an app whose pool is empty
and whose id names a starter, it fetches `images/<id>.sqlite` and installs it
with `importDb`. The app list adopts these ids, so apps installed or moved
before it ships appear in it.

### Moving existing playground data

On first load, each example's saved state is turned into an image under its
example id, once. The legacy stores are `localStorage`'s
`trails-browser:<example>:files` and the IndexedDB database in
`host/storage.ts`.

- **Database and files:** the database bytes are imported, then the move
  creates `sqlar` and `trails_meta`, writes every file into `sqlar`, writes the
  `trails_meta` keys `trails`, `name` and `open`, and sets `application_id` and
  `user_version`.
- **Files only:** the starter image is installed and the saved files replace
  its `sqlar` rows, so the app keeps its code and gets the starter's schema and
  seed data. A migration the saved files add runs at the next boot, as now.
- **Database only:** the database is imported as above and its files come from
  the starter.

After the image is written, both legacy entries are removed, as
`migrateLegacyStorage` already does for older keys.

### Apps and forking

The example picker becomes an app list, read from the `apps` pool. The two
examples become starter images baked at build time (migrated and seeded under
Node, which the blog already runs on) and fetched as `.sqlite` files; creating
an app adds an `apps` row and installs a starter into a new pool. Deleting an
app removes its row and its pool (`removeVfs`).

**Fork** copies an app to a new id, by default with its data: the parent's
bytes come from `exportFile` and go into the new pool with `importDb`.
**Fork code only** makes the same copy and sets the `trails_meta` key
`seed_pending`. The runtime acts on that key at the fork's first boot, before
the app loads: with `PRAGMA foreign_keys = OFF` it deletes every row of every
table except `sqlar`, `trails_meta`, `schema_migrations`,
`ar_internal_metadata` and `sqlite_*`, clears `sqlite_sequence` so new ids start
where a fresh app's do, turns foreign keys back on, runs `db:seed`, and removes
the key.

Both write `forked_from` (the parent's id) and `forked_hash` into
`trails_meta`, and `forked_from` into the `apps` row. The hash is SHA-256 over
the parent's `sqlar` rows ordered by `name` (each `name`, `NUL`, uncompressed
`data`), so it fingerprints the code alone and a later RFC can show what
changed since a fork. **Export** downloads the image's `exportFile` bytes,
taken in the worker between statements, so the file is a consistent snapshot
even while the app is running.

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
- 2026-12-02: review: `ImageDatabaseTasks` keeps the image on `db:drop`; a
  second tab copies through the holder; legacy moves write a valid image;
  starters install by example id; the `apps` pool's table; code-only forks
  seed at first boot; browser floors recorded from SQLite's docs
- 2026-12-02: one `opfs-sahpool` pool per app; moving existing data; the fork
  hash and export snapshot defined; Verification uses only in-scope features
