---
title: "Read the remaining hand-kept guard lists from the tree"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 460
priority: null
pr: trails#11428
claim: "2026-12-14T14:27:47Z"
assignee: "convention-changes-name-the-constant-tables-they-may-stale"
blocked-by: null
closed-reason: null
---

## Context

`guard-lists-name-their-failing-check` added `pnpm guards` and derived two lists in
`vendor/sources.test.ts`. Four lists that the tree already answers were left out for size:

- `parity.config.ts` `enrollment.rubyCompatCalls` always equals `PACKAGES`
  (`packages/parity/lib/api-compare/lint-ruby-compat-calls.ts`, `ENROLLED_PACKAGES`;
  its test asserts the equality). It failed 2 of the 14 runs the story counted.
- `marks: [...]` in each `packages/<pkg>/parity.config.ts` repeats the
  `<gate>-mark.json` files in that package's `parity/` directory
  (`packageMarks`, `packages/parity/lib/config.ts`).
- `packages/parity/lib/test-compare/assertion-receipts.ts` imports 32
  `packages/<pkg>/parity/assertion-receipts.ts` files by hand and maps each to the
  kebab-case of its export name. A `readdir` with a dynamic import gives the same map.
- "testPathsManifest returns absolute test dirs for every test-compared package"
  (`vendor/sources.test.ts`) lists the packages whose parity units have a `testRoot` or
  `testGlobs`. `MISSING_TAG_PACKAGES` is also written twice, in `lint-inlined-from.ts`
  and its test.

A finished version, tested, is on the local branch `wip/derived-guard-lists` of the shared
trails checkout. It adds about 60 lines and deletes about 400, over 49 package configs.

## Acceptance criteria

- The four lists are read from the tree, and the duplicate of `MISSING_TAG_PACKAGES` is gone.
- `pnpm guards` passes, `packages/parity/lib/guards.json` drops the titles that no longer
  guard a list, and `docs/parity-gates.md` § "Hand-kept lists" is updated.
