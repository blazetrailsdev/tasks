---
title: "Export a playground app as its SQLite file"
status: in-progress
updated: 2026-12-03
rfc: "0270-browser-app-images"
cluster: null
packages: ["website"]
deps: [playground-app-list-and-fork]
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11052
claim: "2026-12-03T14:56:54Z"
assignee: "editor-writes-through-the-runtime"
blocked-by: null
closed-reason: null
---

## Context

Under the RFC an app is one file in OPFS. Import is a non-goal until per-app
origins exist.

## Acceptance criteria

- [ ] **Export** downloads `<name>.sqlite`, the worker's `exportFile` bytes,
      taken between statements
- [ ] The exported file, opened with the `sqlite3` CLI, lists the app's files
      with `sqlite3 app.sqlite -A --list`

## Verification

A smoke step downloads the export; `sqlite3` on it passes
`PRAGMA integrity_check` and lists the app's files with `-A --list`.
