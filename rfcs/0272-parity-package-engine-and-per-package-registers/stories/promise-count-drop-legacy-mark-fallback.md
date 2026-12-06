---
title: "promise-count-drop-legacy-mark-fallback"
status: done
updated: 2026-12-06
rfc: "0272-parity-package-engine-and-per-package-registers"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11181
claim: "2026-12-06T03:08:12Z"
assignee: "promise-count-drop-legacy-mark-fallback"
blocked-by: null
closed-reason: null
---

## Context

trails#11174 moved the promise-count mark into per-package
`packages/<pkg>/parity/promise-count-mark.json` files. `markAt(ref)` in
`packages/parity/lib/promise-count.ts` still falls back to the pre-move
`packages/parity/lib/promise-count-mark.json` (`LEGACY_MARK_FILE`) so the
moving PR was held to the old marks. Once every base a `--changed` run can see
is past the move, that branch is dead code.

## Acceptance criteria

- `LEGACY_MARK_FILE` and its fallback branch in `markAt` are deleted; `markAt`
  returns null where `ref` holds no per-package promise-count mark file.
- `pnpm parity:promises --changed origin/main` still passes.
