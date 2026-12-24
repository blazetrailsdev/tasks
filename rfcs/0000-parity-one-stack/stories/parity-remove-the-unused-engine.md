---
title: "Delete the second engine and the `parity-next` bin"
status: ready
updated: 2026-12-24
rfc: "0000-parity-one-stack"
cluster: stack
packages: [parity, scripts]
deps:
  - parity-scoped-verdicts-equal-full-verdicts
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0285 started a second parity engine beside the scripts. The operator dropped it on 2026-12-24.
What landed is `packages/parity/lib/engine/` (2,322 lines) and `packages/parity/test/engine/`
(887 lines): `bench`, `extract`, `index` and `verify`. No gate reads any of it.

## Acceptance criteria

- [ ] `lib/engine/`, `test/engine/`, `bin/parity-next.js` and its `bin` entry in `packages/parity/package.json` are gone, with their lines in `.gitignore` and `scripts/ci/repo-checks-suites.json`.
- [ ] What is still used is moved first, not deleted: `parseSpec` and `workflowSteps` from `lib/engine/bench/stack.ts`, which `test/comparison.test.ts` imports, and whatever `parity-scoped-verdicts-equal-full-verdicts` took from `lib/engine/verify/`.
- [ ] `git grep -nE 'lib/engine|parity-next' -- packages scripts docs .github .gitignore` finds nothing.
- [ ] No gate's output changes.

## Notes

This is a deletion of about 3,000 lines, which is over the line ceiling. Ask the operator for the
exception before opening the PR, or split it by directory. The `est-loc` of 0 means no new code.
