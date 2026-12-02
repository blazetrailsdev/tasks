---
title: "Bake the playground's examples into starter app images"
status: done
updated: 2026-12-02
rfc: "0270-browser-app-images"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: trails#11026
claim: "2026-12-02T20:12:53Z"
assignee: "bake-playground-starter-images"
blocked-by: null
closed-reason: null
---

## Context

The examples are bundled with `import.meta.glob` in
`packages/website/playground/src/host/templates.ts` (`examples/browser-sqlite`,
`templates/library`). The RFC's format is a `sqlar` table plus `trails_meta` beside the app's
tables, with `application_id` and `user_version` set in the header.

## Acceptance criteria

- [ ] A build script runs each example's `db:migrate` and `db:seed` under Node
      into a new SQLite file, then writes every app file into `sqlar`
      (uncompressed), the RFC's `trails_meta` keys, `PRAGMA application_id` and
      `PRAGMA user_version`
- [ ] `playground:build` emits `images/blog.sqlite` and `images/library.sqlite`
- [ ] `db/schema.ts` in the image names neither `sqlar` nor `trails_meta`
      (`SchemaDumper.ignoreTables`, `packages/activerecord/lib/schema-dumper.ts:35`)

## Verification

`sqlite3 images/blog.sqlite -A --list` lists the app's files, and
`PRAGMA application_id` answers `1414679635`.
