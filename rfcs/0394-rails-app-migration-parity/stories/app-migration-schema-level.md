---
title: "Schema level: schema.rb and migrations, reusing scripts/schema-compare"
status: blocked
updated: 2026-12-26
rfc: "0394-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report, schema-compare]
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: "trails#11904 ships every criterion but the first; after it merges, converge scripts/schema-compare/parse-schema-rb.ts and its Verdict classes with the Prism reader in packages/app-parity"
closed-reason: null
---

## Context

RFC 0263 `schema-compare` parses `db/schema.rb` and declares `structure.sql`
unsupported. `scripts/schema-compare/compare.ts:65` (`SCHEMA_FILES`) and
`scripts/schema-compare/parse-schema-rb.ts` already parse Rails schema files and
classify drift (`Verdict`, `compare.ts:153`) for the canonical test schema.

## Acceptance criteria

- [ ] The schema level reuses the `parse-schema-rb.ts` parser and the `Verdict`
      classes rather than a second schema.rb parser (converge with 0263
      `schema-compare` if it landed its own).
- [ ] `db/migrate/*` versions on both sides are compared; a Rails migration with
      no trails counterpart is an item in the drilldown.
- [ ] A multi-database app (`config/database.yml` with several databases, each
      with its own `db/<name>_schema.rb`) gets one comparison per database,
      paired by `levels.schema.databases`; a schema with no partner is an item.
- [ ] Verified on writebook (`examples/electron-writebook/db/schema.ts`).
- [ ] Config: `levels.schema.databases` maps each Rails database name to its
      trails schema file stem (default: the same name); `levels.schema.migrations`
      (default `true`) turns the migration comparison off.
