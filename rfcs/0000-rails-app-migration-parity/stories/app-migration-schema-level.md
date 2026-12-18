---
title: "Schema level: structure.sql and migrations, reusing scripts/schema-compare"
status: draft
updated: 2026-12-18
rfc: "0000-rails-app-migration-parity"
cluster: app-levels
packages: [parity, app-parity]
deps: [app-migration-level-taxonomy-and-report, schema-compare]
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

RFC 0263 `schema-compare` parses `db/schema.rb` and declares `structure.sql`
unsupported. `scripts/schema-compare/compare.ts:65` (`SCHEMA_FILES`) and
`scripts/schema-compare/parse-schema-rb.ts` already parse Rails schema files and
classify drift (`Verdict`, `compare.ts:153`) for the canonical test schema.

## Acceptance criteria

- [ ] The schema level reuses the `parse-schema-rb.ts` parser and the `Verdict`
      classes rather than a second schema.rb parser (converge with 0263
      `schema-compare` if it landed its own).
- [ ] A `db/structure.sql` app is compared table/column/index-wise instead of
      being skipped.
- [ ] `db/migrate/*` versions on both sides are compared; a Rails migration with
      no trails counterpart is an item in the drilldown.
- [ ] Verified on writebook (`examples/electron-writebook/db/schema.ts`).
