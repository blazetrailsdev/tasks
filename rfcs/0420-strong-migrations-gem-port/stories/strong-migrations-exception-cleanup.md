---
title: "Show the message first, without the wrapper's noise"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-app
packages: ["strong-migrations"]
deps: ["strong-migrations-checker", "strong-migrations-checks-indexes-removals-and-renames"]
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:03Z"
assignee: "strong-migrations-exception-cleanup"
blocked-by: null
---

## Context

RFC § Design 8. Upstream: `lib/strong_migrations/migration_context.rb` (46 lines), which
has no upstream tests. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

trails' `Migrator` wraps the error as Rails does (probed): the outer message starts with
"An error has occurred, …" and has three newlines before the gem's header, and `cause` is
the `UnsafeMigration`. rake prints `cause` at `packages/rake/lib/application.ts:233`.
`excSetBacktrace` is at `packages/ruby-compat/lib/backtrace-location.ts:201`.

## Acceptance criteria

- [ ] `MigrationContext` `up`, `down` and `run` are prepended (`packages/activerecord/lib/migration.ts:1532`, `:1547`, `:1570`).
- [ ] `trails db:migrate` on an unsafe migration prints the message once, with no "Caused by" and no package frames; with `--trace` the full backtrace is printed.
- [ ] The `ar` command, which has no rake application, prints the message once and does not crash.
- [ ] Only the error being handled is changed: a second, unrelated error keeps its `cause` and message.
