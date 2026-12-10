---
title: "package-scoped-parity-conventions-move"
status: in-progress
updated: 2026-12-10
rfc: "0280-package-owned-parity-config"
cluster: config
packages:
  - "parity"
deps: ["per-package-parity-config"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11332
claim: "2026-12-10T16:47:09Z"
assignee: "package-parity-config-owns-marks-and-source"
blocked-by: null
closed-reason: null
---

## Context

`parity/conventions.ts` (root) holds tables whose rows are each about one
package: `SCOPED_SKIP_GROUPS`, `RUBY_FILE_TS_OVERRIDE_GROUPS`,
`ARITY_OVERRIDE_GROUPS`, `RUBY_ONLY_CLASSES`. They reach the engine through
the root config's `conventions` (`ParityConventions`,
`packages/parity/lib/config.ts`).

trails#11263 added `PackageParityConfig.conventions` and
`mergePackageConventions` (`packages/parity/lib/config.ts`) and moved arel's
arity rows and `I18n::JSON`. Still in root: `SCOPED_SKIP_GROUPS`,
`RUBY_FILE_TS_OVERRIDE_GROUPS`, and the activemodel/activerecord
`ARITY_OVERRIDE_GROUPS` rows. `TS_CLASS_RENAMES` stays in root: it is keyed
globally by Ruby short name (`api-compare/compare.ts`), and the validator
refuses it in a package config. Package rows append after root rows in
directory order, and `docs/ruby-ts-conventions.md` renders the tables in
order, so moves must keep `pnpm parity:api:conventions --check` green (or the
renderer sorts, in the same PR).

## Acceptance criteria

- A row scoped to one package moves to that package's `parity.config.ts`
  under `conventions`; repo-wide rows (`SKIP_GROUPS`, `TOKEN_RENAMES`,
  `PHRASE_RENAMES`) stay in the root.
- The engine merges package conventions with the root's;
  `docs/ruby-ts-conventions.md` regenerates unchanged.
