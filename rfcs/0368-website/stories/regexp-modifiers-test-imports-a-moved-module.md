---
title: "The playground's regexp-modifiers test imports a module that moved to browser-runtime"
status: draft
updated: 2026-12-24
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/test/regexp-modifiers.test.ts:5` imports `rewriteModifiers` from
`../src/runtime/regexp-modifiers.ts`, which no longer exists. trails#10927 moved the module to
`packages/browser-runtime/lib/regexp-modifiers.ts` (`rewriteModifiers` is exported at line 99) and left the
test behind, so the file fails to load with "Cannot find module" and none of its tests run. Seen while
running `pnpm vitest run packages/website` for trails#11801.

CI does not show it because no job runs `packages/website/playground/test`
(`ci-runs-the-playground-unit-tests`). `packages/browser-runtime` has no `test/` directory, so nothing
unit-tests the rewriter today.

## Acceptance criteria

- The test imports `rewriteModifiers` from where it lives now, by moving to `packages/browser-runtime/test/` or by correcting the import.
- Every test in the file runs and passes. A test that fails once it loads is fixed in the rewriter, not dropped.
- If the file moves, the `include` lists in `vitest.config.ts` and the unit-tests job in `.github/workflows/ci.yml` pick it up, and `pnpm guards` passes.
