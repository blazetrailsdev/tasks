---
title: "delete-central-constant-residue-fallback"
status: draft
updated: 2026-12-28
rfc: "0332-parity"
cluster: null
packages: []
deps:
  - constant-residue-is-per-package-without-row-counts
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The constant record moved from one central file to `constant-residue.json` in each package's `parity/` directory (story `constant-residue-is-per-package-without-row-counts`). `baseRecords` in `packages/parity/lib/api-compare/class-paths.ts` reads each package's record at the fork point, and falls back to that package's key in `CENTRAL_RECORD` (`packages/parity/lib/api-compare/constant-residue.json`) when the fork point predates the move. The arm is dead once no open branch forks from before it. Precedent: `delete-pre-move-register-fallbacks` (RFC 0272).

## Acceptance criteria

- No open PR's merge base with `origin/main` still holds `packages/parity/lib/api-compare/constant-residue.json`.
- `CENTRAL_RECORD` and the fallback arm of `baseRecords` are deleted, with the test that covers it.
- `pnpm parity:class-paths --check` stays green, and a new unreceipted `excluded` key still reds it.
