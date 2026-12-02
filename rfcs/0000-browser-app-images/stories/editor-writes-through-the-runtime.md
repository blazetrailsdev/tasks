---
title: "The playground editor edits an app through the runtime"
status: draft
updated: 2026-12-02
rfc: "0000-browser-app-images"
cluster: null
packages: ["website", "browser-runtime"]
deps: [runtime-boots-from-an-app-image]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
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
      (`host/storage.ts`) are combined into one image once and both removed,
      as `migrateLegacyStorage` does for older keys
- [ ] The type checker and generators read the mirror; generator writes land in
      the image through the VFS

## Verification

`pnpm playground:smoke`'s edit-a-view and restart steps pass, and a page
seeded with the old `localStorage` and IndexedDB data boots with those files
and rows.
