---
title: "sweep-the-tooling-trees-in-no-freeform-comments"
status: closed
updated: 2026-12-28
rfc: "0332-parity"
cluster: null
packages: [website]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Obsolete: Operator ruling 2026-12-28, the tooling and site trees stay excluded from no-freeform-comments for good. CLAUDE.md gives them their own rule: comment only context the code cannot show."
---

## Context

Story `enroll-remaining-packages-in-no-freeform-comments` swept every
`packages/*` row out of the `no-freeform-comments` exclusion list in
`eslint.config.mjs`. What is left on that list is not a package: the site,
the examples app, and the tooling trees that build and gate the port.

Remaining rows (`eslint.config.mjs`, the block whose rule is
`blazetrails/no-freeform-comments`):

- `packages/website/**`
- `examples/**`
- `eslint/**`
- `scripts/**`
- `packages/parity/**`, and four files of `packages/app-parity/lib/test-compare/`
- `eslint.config.mjs`
- `vitest.config.ts`
- `vitest.dx-tests.config.ts`

`packages/parity/lib/test-compare/output/**` is the one PERMANENT row and stays.

These trees are the ones whose comments are most likely to be load-bearing:
`packages/parity/eslint/no-freeform-comments.mjs` documents the keep-set the rule enforces,
`eslint.config.mjs` documents each ratchet's only-shrink contract, and
`scripts/**` carries the gate contracts. Sweeping them is a judgement call per
file, not a mechanical `--fix`, which is why the packages went first.

`packages/parity/eslint/no-freeform-comments-scope.mjs`'s `sweptFilesInsideUnsweptTrees` is
down to 65 entries, all under these rows; it empties when the last row goes.

## Acceptance criteria

- [ ] Each remaining row is deleted from the `no-freeform-comments` `ignores`
      block, never re-added, with `packages/parity/lib/test-compare/output/**` the sole
      survivor.
- [ ] The sweep is the rule's `--fix` output; anything rescued by hand is
      named in the PR body with what reads it.
- [ ] `sweptFilesInsideUnsweptTrees` shrinks with its rows.
- [ ] `pnpm lint` clean; no new eslint-disable.

## Re-checked 2026-12-27

Checked on trails main at dfe898c189. The rows are still there. CLAUDE.md now gives these trees their own rule, "comment only context the code cannot show, never to narrate a line", which reads as if the exclusion is meant to stay. The operator decides which holds before anyone starts.
