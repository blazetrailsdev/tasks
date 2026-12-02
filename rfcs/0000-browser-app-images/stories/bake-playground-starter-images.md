---
title: "Bake the playground's examples into starter app images"
status: draft
updated: 2026-12-02
rfc: "0000-browser-app-images"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The examples are bundled with `import.meta.glob` in
`packages/website/playground/src/host/templates.ts` (`examples/browser-sqlite`,
`templates/library`). The RFC's format is `trails_files` plus `trails_meta`
beside the app's tables.

## Acceptance criteria

- [ ] A build script runs each example's `db:migrate` and `db:seed` under Node
      into a new SQLite file, then writes every app file into `trails_files`
      and the RFC's `trails_meta` keys
- [ ] `playground:build` emits `images/blog.sqlite` and `images/library.sqlite`
- [ ] `db/schema.ts` in the image names neither `trails_*` table
      (`SchemaDumper.ignoreTables`, `packages/activerecord/lib/schema-dumper.ts:35`)
