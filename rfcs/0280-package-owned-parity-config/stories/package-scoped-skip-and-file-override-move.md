---
title: "package-scoped-skip-and-file-override-move"
status: closed
updated: 2026-12-10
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
closed-reason: "FALSIFIED: duplicate of package-scoped-parity-conventions-move, which stays open for the SCOPED_SKIP_GROUPS and RUBY_FILE_TS_OVERRIDE_GROUPS moves (trails#11332 is not closing it)."
---

## Context

`package-scoped-parity-conventions-move` moved the activemodel/activerecord
`ARITY_OVERRIDE_GROUPS` rows into `packages/activemodel/parity.config.ts` and
`packages/activerecord/parity.config.ts` (`conventions.arityOverrideGroups`),
leaving root `ARITY_OVERRIDE_GROUPS` empty and deleted. Two tables did not fit
under that PR's LOC ceiling and are still in the root `parity/conventions.ts`:

- `RUBY_FILE_TS_OVERRIDE_GROUPS` (`parity/conventions.ts:9-331`): keys are
  `<package>:<ruby path>`, so each row's package is in its key (activesupport
  47, activestorage 34, actionmailbox 16, turbo-rails 15, devise 9, ...). Not
  rendered in `docs/ruby-ts-conventions.md`, so order is free. A multi-package
  group splits into one group per package config, keeping its reason.
- `SCOPED_SKIP_GROUPS` (`parity/conventions.ts:455-1724`): 53 rows carry
  `packages: [<one>]` (nokogiri, pg, trailties, ...) and move to that package's
  config. Rows with no `packages` apply in every package and need their
  package decided from `rubyFiles` first. Rendered in order by
  `explainConventions` (`packages/parity/lib/conventions.ts`), so the doc
  reorders unless the renderer sorts.

The engine side already exists: `PackageConventions`, `mergePackageConventions`
(`packages/parity/lib/config.ts`).

## Acceptance criteria

- Every `RUBY_FILE_TS_OVERRIDE_GROUPS` row lives in the parity.config.ts of the
  package its key names; the root export is gone.
- Every `SCOPED_SKIP_GROUPS` row with a single `packages` entry lives in that
  package's config; rows remaining in root are the ones no single package owns.
- `pnpm parity:api:conventions --check` green; any doc diff is ordering only.
