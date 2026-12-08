---
title: "package-scoped-parity-conventions-move-rest"
status: closed
updated: 2026-12-08
rfc: "0280-package-owned-parity-config"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "FALSIFIED: duplicate of package-scoped-parity-conventions-move, which stays open for the remaining rows (trails#11263 shipped merge support and the first rows)"
---

## Context

The package-scoped-parity-conventions-move PR added `conventions` to
`PackageParityConfig` (`packages/parity/lib/config.ts`,
`PackageConventions`, `mergePackageConventions`) and moved the arel
`ARITY_OVERRIDE_GROUPS` rows to `packages/arel/parity.config.ts` and
`RUBY_ONLY_CLASSES`' `I18n::JSON` to `packages/i18n/parity.config.ts`.
Still in root `parity/conventions.ts`: `SCOPED_SKIP_GROUPS` (~1270 lines,
`:443`), `RUBY_FILE_TS_OVERRIDE_GROUPS` (`:9`), the activemodel/activerecord
`ARITY_OVERRIDE_GROUPS` rows, and any package-scoped `TS_CLASS_RENAMES` rows.
Moving them all exceeds one PR's LOC ceiling (each moved line counts twice).

The merge appends package rows after the root's in directory order, and
`docs/ruby-ts-conventions.md` renders these tables in order, so move rows in
an order that keeps `pnpm parity:api:conventions --check` green (or change the
renderer to sort, in the same PR).

## Acceptance criteria

- Every remaining package-scoped row lives in its package's
  `parity.config.ts` under `conventions`, split across PRs per package group.
- `pnpm parity:api:conventions --check` stays green.
