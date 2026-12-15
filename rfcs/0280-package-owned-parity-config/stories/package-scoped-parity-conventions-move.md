---
title: "package-scoped-parity-conventions-move"
status: in-progress
updated: 2026-12-15
rfc: "0280-package-owned-parity-config"
cluster: config
packages:
  - "parity"
deps: ["per-package-parity-config"]
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11478
claim: "2026-12-15T16:50:12Z"
assignee: "call-args-naming-actionview-listen-enroll"
blocked-by: null
closed-reason: null
---

## Context

`parity/conventions.ts` (root) holds tables whose rows are each about one
package: `SCOPED_SKIP_GROUPS`, `RUBY_FILE_TS_OVERRIDE_GROUPS`,
`ARITY_OVERRIDE_GROUPS`, `RUBY_ONLY_CLASSES`. They reach the engine through
the root config's `conventions` (`ParityConventions`,
`packages/parity/lib/config.ts`).

`PackageParityConfig.conventions` and `mergePackageConventions`
(`packages/parity/lib/config.ts`) merge package rows after the root's. The
arity, Ruby-only-class and `RUBY_FILE_TS_OVERRIDE_GROUPS` rows have moved.
`TS_CLASS_RENAMES` stays in root: it is keyed globally by Ruby short name
(`api-compare/compare.ts`), and the validator refuses it in a package config.

Still in root: `SCOPED_SKIP_GROUPS` (`parity/conventions.ts`, 81 groups, about
1,270 lines to delete and 750 to add at the package configs' print width), so
it takes more than one PR under a 1,000 LOC ceiling. 53 groups name one package
in `packages`. The 28 that name none belong to activesupport (19), thor (4),
activerecord (4, one of them its test support) and rack (1). They apply in every package today, so leave
`packages` unset when moving one or check that setting it changes nothing. The
`PG_*`, `NOKOGIRI_*` and `ADDRESSABLE_*` reason constants move with their rows.

`explainConventions` (`packages/parity/lib/conventions.ts`) renders the scoped
skips in table order, so a move reorders `docs/ruby-ts-conventions.md` unless
the renderer sorts them.

## Acceptance criteria

- A row scoped to one package moves to that package's `parity.config.ts`
  under `conventions`; repo-wide rows (`SKIP_GROUPS`, `TOKEN_RENAMES`,
  `PHRASE_RENAMES`) stay in the root.
- The engine merges package conventions with the root's;
  `docs/ruby-ts-conventions.md` regenerates unchanged.
