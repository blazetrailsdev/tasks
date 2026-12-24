---
title: "Create @blazetrails/strong-migrations"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-setup
packages: ["strong-migrations"]
deps: ["vendor-strong-migrations-source"]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:20Z"
assignee: "strong-migrations-package-setup"
blocked-by: null
---

## Context

RFC § Design 1. Precedent: `packages/lograge` for the package files and
`packages/devise-security` for the SQL lanes.

Upstream: `lib/strong_migrations/version.rb` (3 lines), and the error classes in
`lib/strong_migrations.rb:22-24`. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

## Acceptance criteria

- [ ] `packages/strong-migrations` exists and is published, with `NOTICE`, `README.md`, `CLAUDE.md` and `parity.config.ts`.
- [ ] It depends on `activerecord`, `activesupport` and `ruby-compat`; `trailties` and `rake` are optional peers.
- [ ] `VERSION`, `Error`, `UnsafeMigration` and `UnsupportedVersion` are ported, under the `StrongMigrations` namespace.
- [ ] The package is in `SUITES` (`scripts/ci/sql-lanes.mjs:14`), `vitest.config.ts` and `ci.yml`; `pnpm guards` is green. It runs on the SQLite and PostgreSQL lanes until `strong-migrations-mysql-and-mariadb-adapters` adds MariaDB.
- [ ] `parity:api` and `parity:test` report the package.
- [ ] A test imports the root entry with neither optional peer installed.
