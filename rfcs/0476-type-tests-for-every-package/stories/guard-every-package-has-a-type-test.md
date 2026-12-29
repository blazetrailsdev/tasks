---
title: "A guard fails a published package that has no type test"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: gates
packages: ["scripts", "parity"]
deps: ["package-type-tests-read-the-built-declarations"]
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:40Z"
assignee: "guard-every-package-has-a-type-test"
blocked-by: null
closed-reason: null
---

## Context

Five published packages have type tests, and nothing asks a new one for any. `pnpm guards` (`packages/parity/lib/guards.ts`, titles in `guards.json`) already runs the tests that hold hand-kept lists to the tree.

## Acceptance criteria

- `parity/type-tests-pending.json` lists every published package with no `dx-tests/*.test-d.ts`, sorted.
- The RFC's six tooling packages are exempt by name, in the guard itself.
- The guard fails for a package that is in neither place, for one that is in both, and for a listed package that does not exist.
- The list only shrinks: `pnpm parity:marks` fails when a name is added.
- `pnpm guards` runs it, and `docs/parity-gates.md` says how to take a package off the list.
