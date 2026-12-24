---
title: "alphabetizeSchema, its rake task and the trailtie"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-app
packages: ["strong-migrations"]
deps: ["strong-migrations-checker"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:21Z"
assignee: "strong-migrations-alphabetize-schema-and-trailtie"
blocked-by: null
---

## Context

RFC § Design 8. Upstream: `lib/strong_migrations/schema_dumper.rb` (37 lines),
`railtie.rb` (10), `lib/tasks/strong_migrations.rake` (9) and
`test/alphabetize_schema_test.rb`. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

`SchemaDumper.new` is an async static (`packages/activerecord/lib/schema-dumper.ts:60`).
Precedent for a gem's rake task: `packages/solid-queue/lib/engine.ts:35`.

## Acceptance criteria

- [ ] The dumper module is prepended to the class side of `SchemaDumper`, and `WrappedConnection` uses `delegateMissingTo`.
- [ ] The 3 upstream cases pass; a trails test compares a dump with and without the setting and finds the same lines.
- [ ] `WrappedConnection#send` is a `PERMANENT` scoped skip, and `packages/strong-migrations/CLAUDE.md` says why.
- [ ] `trails strong-migrations:alphabetize-columns` rewrites a booted app's schema file with sorted columns.
- [ ] The root entry does not import the trailtie.
