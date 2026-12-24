---
title: "The install generator"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-app
packages: ["strong-migrations"]
deps:
  [
    "strong-migrations-alphabetize-schema-and-trailtie",
    "strong-migrations-checks-indexes-removals-and-renames",
  ]
deps-rfc: []
est-loc: 280
priority: null
pr: trails#11811
claim: "2026-12-24T18:29:06Z"
assignee: "strong-migrations-install-generator"
blocked-by: null
---

## Context

Upstream: `lib/generators/strong_migrations/install_generator.rb` (42 lines) and
`templates/initializer.rb.tt` (28); no upstream tests. Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

Precedent: `packages/devise-security/lib/generators/devise-security/install-generator.ts`.

## Acceptance criteria

- [ ] `trails generate strong-migrations:install` writes `config/initializers/strong-migrations.ts`, with Ruby's comments and trails code.
- [ ] `targetVersion` is `"9.7"` for mysql and `"19"` otherwise, and the PgBouncer note appears only for PostgreSQL.
- [ ] The custom-check example uses `function`, and a test uncomments and runs it.
- [ ] The generated file type-checks in a new app, and that app stops an unsafe migration run by `trails db:migrate`.
