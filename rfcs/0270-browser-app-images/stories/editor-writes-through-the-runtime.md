---
title: "The playground editor edits an app through the runtime"
status: in-progress
updated: 2026-12-03
rfc: "0270-browser-app-images"
cluster: null
packages: ["website", "browser-runtime"]
deps: [runtime-boots-from-an-app-image]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11052
claim: "2026-12-03T14:56:54Z"
assignee: "editor-writes-through-the-runtime"
blocked-by: null
closed-reason: null
---

## Context

The editor owns `files` in `packages/website/playground/src/host/main.ts`
(`saveFiles`, `:318`) and posts them at every boot (`:741`). Under the RFC the
runtime is the image's only writer.

## Acceptance criteria

- [ ] Edits, creates, renames and deletes are `host:write` messages; the runtime
      replies with the file list, which the editor mirrors read-only
- [ ] The runtime's message listener is installed before the app boots, so a
      syntax error can be fixed after a failed boot
- [ ] Each example's `:files` localStorage key and IndexedDB database
      (`host/storage.ts`) are moved once into the image under the example's
      id, as the RFC's "Moving existing playground data" describes: the result
      has `sqlar`, `trails_meta` (`trails`, `name`, `open`),
      `application_id` and `user_version`, and passes the runtime's image check
- [ ] Files only: the starter is installed and the saved files replace its
      `sqlar` rows. Database only: the database is imported and its files come
      from the starter
- [ ] Both legacy entries are removed after the image is written, as
      `migrateLegacyStorage` does for older keys
- [ ] The type checker and generators read the mirror; generator writes land in
      the image through the VFS

## Verification

`pnpm playground:smoke`'s edit-a-view and restart steps pass, and a page
seeded with the old `localStorage` and IndexedDB data boots with those files
and rows, and pages seeded with files only and with a database only each boot.
