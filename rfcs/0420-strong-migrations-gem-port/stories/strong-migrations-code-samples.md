---
title: "Build the suggested code, and prove that it runs"
status: in-progress
updated: 2026-12-24
rfc: "0420-strong-migrations-gem-port"
cluster: strong-migrations-core
packages: ["strong-migrations"]
deps: ["strong-migrations-checker"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11811
claim: "2026-12-24T18:28:53Z"
assignee: "strong-migrations-code-samples"
blocked-by: null
---

## Context

RFC § Design 3. Upstream: `checks.rb:562-627` (`constraint_str`, `safety_assured_str`,
`command_str`, `backfill_code`, `quote_column_if_needed`, `migration_suffix`,
`model_name`). Upstream paths are in `vendor/strong-migrations/v3.0.0/`.

Precedent for type-checking code out of prose: `scripts/guides-typecheck/check.ts`.

## Acceptance criteria

- [ ] `commandStr` prints `await this.addIndex("users", "name", { algorithm: "concurrently" });`, camelCases option keys, prints nested options, and prints `undefined` for a skipped argument where the trails method needs one.
- [ ] `commandStr` tests cover strings with quotes, arrays, `null`, booleans, numbers, dates and a function default.
- [ ] `backfillCode` prints a loop that awaits `inBatches` and `updateAll`.
- [ ] A shared test helper takes a migration that must be stopped, cuts the code out of the error (which may have text after the code), adds imports and models, type-checks it, loads it from a temporary file and runs it with every check on.
- [ ] Each message with code must have a case in that helper's table. Messages with no case yet are listed, and a test fails if the list names one that has a case.
- [ ] The helper replaces the literal `"..."` default of `addColumnDefaultCallable` with the failing migration's own.
- [ ] The helper also has a type-check-only mode, which builds the sample from the template and `commandStr` without a failing migration. `lockOption` is its one case, and a wrong option in it fails.
- [ ] The helper's own tests stop their migrations with a custom check, since no built-in check is ported yet. A deliberately broken sample makes it fail.
