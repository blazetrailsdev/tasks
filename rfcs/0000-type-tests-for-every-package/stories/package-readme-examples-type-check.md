---
title: "Package README examples type-check in CI"
status: draft
updated: 2026-12-28
rfc: "0000-type-tests-for-every-package"
cluster: gates
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

46 published packages have `ts` or `typescript` blocks in their README. The README is a package's page on npm. `scripts/guides-typecheck/check.ts` compiles every such block, but it reads only `packages/website/docs/guides` (`GUIDES_DIR`), so a README example can name a method that does not exist.

## Acceptance criteria

- `pnpm guides:typecheck` also compiles the `ts` and `typescript` blocks of every published package's `README.md`, and an error names the README and line.
- `<!-- typecheck:skip -->` works there as it does in a guide. A block that is wrong on purpose, such as the `// WRONG` one in `packages/pundit/README.md`, may use it.
- Every faulty example is fixed, not skipped. If the fault is in the package's types, the type is fixed or a story is filed.
- CI runs the check when a package's README changes.
- The PR body says how many blocks were checked, how many failed, and how many are skipped.
