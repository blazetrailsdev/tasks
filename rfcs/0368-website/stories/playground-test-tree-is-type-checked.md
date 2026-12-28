---
title: "The playground's test tree type-checks, and playground:typecheck runs it"
status: draft
updated: 2026-12-28
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/test/tsconfig.json` is not checked by any script: `playground:typecheck` (`packages/website/package.json:27`) runs only `playground/tsconfig.json` and `playground/signaling/tsconfig.json`. `pnpm exec tsc --noEmit -p packages/website/playground/test/tsconfig.json`, run on the trails#11980 branch, gives 8 errors:

- `src/host/type-check.ts(4,28)`: `virtual:trails-virtualizer-url` is not found, as the config does not include `src/virtual.d.ts`
- `test/preview-fetch.test.ts(16,18)`: `browser-runtime/lib/preview-fetch.ts` is not a module
- `test/regexp-modifiers.test.ts(5,34)`: `../src/runtime/regexp-modifiers.ts` is not found
- `test/share-signaling.test.ts(92,31)`: the storage stub's `get` does not match its type
- `test/tab-action-cable.trails.test.ts(43,67)`, `(53,41)`, `(55,65)`, `(118,55)`: `null` passed for an `EventLoop`

## Acceptance criteria

- [ ] `tsc --noEmit -p packages/website/playground/test/tsconfig.json` passes.
- [ ] `playground:typecheck` runs it.
