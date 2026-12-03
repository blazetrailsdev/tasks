---
title: "Smoke checks an export with the sqlite3 CLI; rename keeps trails_meta.name in step"
status: in-progress
updated: 2026-12-03
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11062
claim: "2026-12-03T18:41:40Z"
assignee: "app-image-export-cli-check-and-rename-meta"
blocked-by: null
closed-reason: null
---

## Context

trails#11052 added the app list and Export (RFC 0270). Two gaps remain:

- **Export check runs by hand only.** `export-an-app-image`'s criterion (`sqlite3 app.sqlite "PRAGMA integrity_check"` and `sqlite3 app.sqlite -A --list`) was verified by hand. `packages/website/playground/scripts/smoke.mjs` checks only the SQLite header and the `TRLS` `application_id` of the download.
- **Rename skips other apps' images.** `rename` in `packages/browser-runtime/lib/sqlite-worker.ts` updates `trails_meta.name` only for the open app. Another app's image name would drift from its `apps` row once Rename can target other rows.

## Acceptance criteria

- [ ] Smoke runs `sqlite3` on the downloaded export when it is on PATH, and asserts `integrity_check` = `ok` and that `-A --list` lists `app/` files.
- [ ] Renaming an app that is not open also updates its image's `trails_meta.name`, or Rename stays limited to the open app and the button says so.
