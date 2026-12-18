---
title: "trails-hooks-let-a-release-version-commit-through"
status: in-progress
updated: 2026-12-17
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 50
pr: trails#11539
claim: "2026-12-17T23:11:24Z"
assignee: "ringo-release-bump-waits-for-the-rc-on-npm"
blocked-by: null
closed-reason: null
---

**Repo:** trails (`.husky/pre-commit`, `.husky/pre-push`, `packages/parity/lib/{staged,pre-push}.ts`).

## Context

alpha0.14's release runner works in a fresh worktree of `origin/main`: installed, never built, with no vendor clones. Two hooks stopped it:

- **pre-commit:** `parity staged` decided the version bump "changes the input of a generated file". It ran `pnpm papers --write`, which crashed with `ERR_MODULE_NOT_FOUND …/@blazetrails/ruby-compat/dist/fs-adapter.js`. It also warned that `vendor/` lacked rails, rack and others.
- **pre-push:** the bump edits `packages/trailties/lib/gem-version.ts`, which is in the `lib` of a compared package. `parity pre-push` refused the push: "the comparison gates have not run on this trailties: run `pnpm parity:changed`".

ringo now runs the whole release script with `HUSKY=0` (btwebooks `abd1186`). That works around trails' hooks rather than fixing them, and anyone who cuts a release by hand will hit the same walls.

## Acceptance criteria

- A commit whose diff is exactly what `pnpm release:version <v>` writes passes pre-commit and pre-push in an unbuilt worktree. Either the hooks recognise it, or `release:version` writes the generated outputs (papers) itself.
- `parity pre-push` does not count `gem-version.ts` (or any file only `release:version` writes) as a change to a compared package.
- A test runs both hooks over a `release:version` diff in a fresh, unbuilt checkout.
- Once this lands, ringo's `export HUSKY=0` can be removed (follow-up in btwebooks).
