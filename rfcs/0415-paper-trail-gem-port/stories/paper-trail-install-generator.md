---
title: "paper-trail: install generator"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-generators
packages: ["paper-trail"]
deps: ["paper-trail-record-trail"]
deps-rfc: []
est-loc: 520
priority: null
pr: trails#11779
claim: "2026-12-24T01:09:11Z"
assignee: "paper-trail-install-generator"
blocked-by: null
---

## Context

Precedent: `packages/devise/lib/generators/active-record/devise-generator.ts:22-50`
(`sourceRoot`, `migrationTemplate`) and the `.ts.tt` templates in
`packages/trailties/lib/generators/active-record/migration/templates/`.

On MySQL the generator limits `item_type` to 191 characters and sets the table's engine
and character set (`install_generator.rb`), so the port must recognise trails' MySQL
adapter class. Its upstream spec checks Ruby text; the port checks the
TypeScript equivalents.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/generators/paper_trail/migration_generator.rb` (65 lines)
- `lib/generators/paper_trail/install/install_generator.rb` (106 lines)
- `lib/generators/paper_trail/install/templates/*`, `USAGE`
- `spec/generators/paper_trail/install_generator_spec.rb` (236 lines, 9 examples)

## Acceptance criteria

- [ ] `trails generate paper-trail:install` writes the migration and the initializer. `--with-changes`, `--uuid` and a custom version class name work as upstream.
- [ ] The nine examples pass under their upstream names.
- [ ] A trails-only test runs the generated migration on SQLite, PostgreSQL and MariaDB, then records a version in the table it made.
- [ ] With a migration already there, it prints the gem's message and does not overwrite it.
