---
title: "removeIndex and addReference accept the options they already support"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-framework
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:05Z"
assignee: "migration-option-types-for-strong-migrations"
blocked-by: null
---

## Context

RFC § Design 3. Three calls that strong_migrations tells people to write run correctly
but do not type-check (compiled against `e26a02cb74`):

- `removeIndex("users", "name", { algorithm: "concurrently" })`, and the form with the
  column in the options: `algorithm` is not in the type
  (`packages/activerecord/lib/migration.ts:463-472`).
- `addReference("users", "order", { index: { algorithm: "concurrently" } })`: `index` is
  `boolean` (`migration.ts:537-549`).
- `addReference("users", "order", { foreignKey: { validate: false } })`: `foreignKey` is
  `boolean`. `addBelongsTo` (`:552-564`) has the same two problems.

## Acceptance criteria

- [ ] `removeIndex` accepts `algorithm` in both forms.
- [ ] `addReference` and `addBelongsTo` accept an options object for `index` and `foreignKey`, using the option types `t.references` uses.
- [ ] A type test compiles all the calls above and rejects a misspelt option key.
- [ ] `pnpm examples:typecheck` is green.
