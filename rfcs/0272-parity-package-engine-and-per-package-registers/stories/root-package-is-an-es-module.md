---
title: "root-package-is-an-es-module"
status: in-progress
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11127
claim: "2026-12-05T00:45:58Z"
assignee: "root-package-is-an-es-module"
blocked-by: null
closed-reason: null
---

## Context

The repository root `package.json` has no `"type"` field, so tsx loads a
root `.ts` as CommonJS: a default export arrives as `{ default }`. trails#11122
therefore spelled the RFC's `parity.config.ts` as `parity.config.mts`, and
`packages/parity/lib/config.ts`'s `PARITY_CONFIG_FILES` accepts both.
`packages/parity/lib/vendor-mirrors.ts`' `cjs()` unwraps `{ default }` for the
same reason. `packages/parity` and `vendor/` already set `"type": "module"`.

## Acceptance criteria

- Root `package.json` sets `"type": "module"`; every root and `scripts/`
  entry point still runs (CommonJS-only files converted or renamed `.cjs`;
  `node <file>.js` invocations in shell scripts and CI checked).
- `parity.config.mts` is renamed `parity.config.ts`, its importers follow, and
  `PARITY_CONFIG_FILES` drops the `.mts` arm.
- `vendor-mirrors.ts`' `cjs()` unwrap is removed.
- CI green; `pnpm parity:api` / `pnpm parity:test` numbers unchanged.
