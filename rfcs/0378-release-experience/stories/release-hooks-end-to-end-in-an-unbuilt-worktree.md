---
title: "Release hooks pass a release:version commit end to end in an unbuilt worktree"
status: in-progress
updated: 2026-12-19
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: 90
pr: trails#11571
claim: "2026-12-19T03:25:56Z"
assignee: "release-steps-carry-time-and-ringo-trims-the-run"
blocked-by: null
closed-reason: null
---

## Context

trails#11539 made `parity staged` (`packages/parity/lib/staged.ts`, `plan`) and `parity pre-push` (`packages/parity/lib/pre-push.ts`, `main`) let a `pnpm release:version` diff through, via `packages/parity/lib/release-version.ts`. The tests cover `plan` and `changesBetween` on a temporary repo, not the real `.husky/pre-commit` / `.husky/pre-push` in an unbuilt checkout, as `trails-hooks-let-a-release-version-commit-through` asked. ringo still exports `HUSKY=0` (btwebooks `abd1186`).

## Acceptance criteria

- A script test makes a fresh unbuilt worktree of HEAD, runs `pnpm release:version <v>`, commits and pushes (to a local bare remote) with the real hooks, and both pass.
- btwebooks drops `export HUSKY=0` from the release script once the test is green.
