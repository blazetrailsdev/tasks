---
title: "The api-compare manifest builders export main(argv); the bin stops rewriting process.argv"
status: done
updated: 2026-12-05
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11135
claim: "2026-12-05T04:06:17Z"
assignee: "manifest-builders-take-argv"
blocked-by: null
closed-reason: null
---

## Context

trails#11111 moved the `parity` bin to in-process dispatch: `bin/parity.js` imports each gate module and calls `main(argv)`. Two modules that `api-compare/orchestrate.ts` imports still do their work at import time and read `process.argv` themselves: `api-compare/build-rails-privates-manifest.ts:150,162,165` and `api-compare/build-rails-file-structure-manifest.ts:56`. To make them see the gate's arguments, the bin sets `process.argv` to `[node, modulePath, ...argv]` after the import and before calling `main` (the `run` function in `packages/parity/bin/parity.js`). orchestrate.ts loads them with `await import("./build-rails-privates-manifest.js")`. `scripts/ci/scoped-comparison.sh:79` and the root `prelint` script also run them directly.

## Acceptance criteria

- [ ] Both manifest builders export `main(argv)`, read only that argument, and keep a run-as-script guard for their direct callers.
- [ ] `orchestrate.ts` calls their `main(argv)` instead of relying on side effects at import time.
- [ ] `bin/parity.js` no longer rewrites `process.argv`.
- [ ] `pnpm parity:api` produces the same `eslint/rails-private-methods.json` and `rails-file-structure-method-order.json`.
