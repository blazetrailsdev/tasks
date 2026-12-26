---
title: "Delete the second engine and the `parity-next` bin"
status: in-progress
updated: 2026-12-26
rfc: "0423-parity-one-stack"
cluster: stack
packages: [parity, scripts]
deps:
  - parity-scoped-verdicts-equal-full-verdicts
deps-rfc: []
est-loc: 3300
priority: null
pr: trails#11875
claim: "2026-12-26T02:45:37Z"
assignee: "parity-remove-the-unused-engine"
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

Nearly all of the 3,300 lines are deletions, and the RFC's `max-est-loc` exists for this story alone.
