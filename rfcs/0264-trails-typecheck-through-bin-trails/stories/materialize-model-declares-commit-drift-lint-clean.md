---
title: "materialize-model-declares-commit-drift-lint-clean"
status: in-progress
updated: 2026-12-03
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11049
claim: "2026-12-03T14:43:51Z"
assignee: "materialize-hoist-keeps-activerecord-base-distinct"
blocked-by: null
closed-reason: null
---

## Context

Found while working materialize-model-declares-drift-over-test-models. After that
PR, `packages/activerecord/scripts/materialize-model-declares.ts` is idempotent
(a second run reports `unchanged`) and the output typechecks: the TS2611
property-vs-accessor clash (`DeveloperCalledJamis#legacy_updated_at` redeclared
by `InheritedPoorDeveloperCalledJamis`) is fixed in
`activerecord-cli/lib/type-virtualization/synthesize.ts` by skipping a column an
in-file ancestor already declares.

The drift is genuine, not duplication: `developer.ts` +6393 lines (≈30 classes on
the `developers` table that extend `Base` with only `tableName`, each getting the
full get/set + dirty-tracking interface for every column), `topic.ts` +345
(`heading` plus `{ constructor }` interfaces for subclasses).

Two things kept it out of that PR:

- The emitted `export interface X` merges fail
  `@typescript-eslint/no-unsafe-declaration-merging` (90 errors); the hand
  materialized classes carry `// eslint-disable-next-line
@typescript-eslint/no-unsafe-declaration-merging` before the class. The script
  must emit that line before each class it merges an interface into.
- The commit is ~6.8k lines, over the PR LOC ceiling; it needs an operator waiver.

## Acceptance criteria

- The script emits the eslint-disable line before each merged class, so the
  materialized files pass lint.
- Run the script over the pilot files and commit the result; a second run reports
  `unchanged` and `pnpm typecheck` is clean.
