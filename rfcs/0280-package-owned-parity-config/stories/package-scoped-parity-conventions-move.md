---
title: "package-scoped-parity-conventions-move"
status: claimed
updated: 2026-12-08
rfc: "0280-package-owned-parity-config"
cluster: config
packages:
  - "parity"
deps: ["per-package-parity-config"]
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: "2026-12-08T15:55:07Z"
assignee: "manifest-mtime-gate-sees-removed-package-config"
blocked-by: null
closed-reason: null
---

## Context

`parity/conventions.ts` (root) holds tables whose rows are each about one
package: `SCOPED_SKIP_GROUPS`, `RUBY_FILE_TS_OVERRIDE_GROUPS`, `TS_CLASS_RENAMES`,
`ARITY_OVERRIDE_GROUPS`, `RUBY_ONLY_CLASSES`. They reach the engine through
the root config's `conventions` (`ParityConventions`,
`packages/parity/lib/config.ts`).

## Acceptance criteria

- A row scoped to one package moves to that package's `parity.config.ts`
  under `conventions`; repo-wide rows (`SKIP_GROUPS`, `TOKEN_RENAMES`,
  `PHRASE_RENAMES`) stay in the root.
- The engine merges package conventions with the root's;
  `docs/ruby-ts-conventions.md` regenerates unchanged.
