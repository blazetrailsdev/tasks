---
title: "parity-general-ruby-convention-rows-ship-in-the-package"
status: in-progress
updated: 2026-12-23
rfc: "0408-redis-client-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11768
claim: "2026-12-23T18:49:22Z"
assignee: "parity-general-ruby-convention-rows-ship-in-the-package"
blocked-by: null
closed-reason: null
---

## Context

`parity-tooling-runs-outside-the-monorepo` made every gate run in a repository that is one gem. It left one of its criteria: the convention rows that describe Ruby in general still sit in trails' `parity/conventions.ts`, so another repository must copy them. Moving them is about 210 changed lines, which did not fit that PR's 1000-line ceiling.

- `parity/conventions.ts`: `PROTOCOL_DEFINITION_NAMES` and every `SKIP_GROUPS` group but the last describe Ruby (object protocol names, `included` / `inherited` / `const_missing` hooks, `method_missing`). The last group (`any_schema_needs_update?`, `db_configs_in_current_env`, `load_schema!`) is about activerecord.
- `INHERITANCE_SKIP_CLASSES`, `SCOPED_SKIP_GROUPS`, `TOKEN_RENAMES`, `TS_CLASS_RENAMES` and `PHRASE_RENAMES` name trails packages and stay.
- `parity.config.ts` passes both tables to `mergePackageConventions`.
- `packages/parity/test/fixtures/one-gem/parity.config.ts` passes empty tables today.

## Acceptance criteria

- `@blazetrails/parity/ruby-conventions` exports the general protocol names and skip groups, text and order unchanged.
- `parity/conventions.ts` builds its tables from that export and keeps only the rows about trails packages. `docs/ruby-ts-conventions.md` regenerates without a diff.
- `packages/parity/test/fixtures/one-gem/parity.config.ts` uses the export.
- `pnpm parity:api` and `pnpm parity:test` numbers in trails are unchanged.
