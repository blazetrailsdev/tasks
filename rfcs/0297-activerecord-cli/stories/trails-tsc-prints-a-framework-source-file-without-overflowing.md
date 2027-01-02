---
title: "trails-tsc prints a framework source file without overflowing the stack"
status: draft
updated: 2027-01-02
rfc: "0297-activerecord-cli"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc --print-virtualized packages/activerecord/lib/base.ts` exits 1 with `trails-tsc: Maximum call stack size exceeded`. trails#12222 removed an earlier overflow, in a regular expression; this one is in the value analysis and remains. An app is not affected by this file, because it reads the framework's declaration files.

`printVirtualized` calls `collectBaseDescendants(configPath, modelMacros, resolved)` (`packages/activerecord-cli/lib/tsc-wrapper/cli.ts:348`). The stack at the overflow repeats these calls, all in `packages/activerecord-cli/lib/type-virtualization/module-links.ts`:

- `valuesIn` (`:435`) -> `valuesRead` (`:597`) -> `returned` (`:482`) -> `returnsOf` (`value-flow.ts:121`)
- `valuesRead` (`:580`) -> `heldIn` (`:503`, `:519`) -> `takenBy` (`:490`) -> `heldIn`
- `heldIn` (`:519`) -> `through` (`:447`) -> `valuesIn`

Not established: whether the chain is a cycle that the visited checks miss, or a very deep but finite one. Settle that first. There is no Rails counterpart (TypeScript tooling).

## Acceptance criteria

- `trails-tsc --print-virtualized packages/activerecord/lib/base.ts` prints the file and exits 0.
- A test in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts` covers the reduced source shape that overflows, and fails on the current sources.
- The fix is not a larger stack size or a caught `RangeError`.
