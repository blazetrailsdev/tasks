---
title: "Link vendor versions a bump adds in existing worktrees"
status: done
updated: 2026-12-14
rfc: "0380-ci-and-dev-time-round-3"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 100
priority: null
pr: trails#11428
claim: "2026-12-14T14:27:47Z"
assignee: "convention-changes-name-the-constant-tables-they-may-stale"
blocked-by: null
closed-reason: null
---

## Context

The pre-commit hook runs `parity staged` (`packages/parity/lib/staged.ts`,
`main`), which runs `pnpm papers --write` when a manifest, a
`parity.config.ts` or `vendor/sources.ts` is staged. `readUpstream`
(`scripts/papers/papers.ts:142-143`) reads `vendor/<name>/<version>/` for
every source.

`scripts/start-worktree.sh` (the "Linking upstream Ruby sources" step) links
those clones once, at the versions current when the worktree is created. When
main bumps a source and an existing worktree rebases, the new version's
directory is missing. After trails#11422 (fugit 1.12.1, mail 2.9.0, rake
13.4.2), rebasing the trails#11419 worktree made a commit to
`packages/dalli/parity.config.ts`, unrelated to the bump, fail with:

    Error: ENOENT: no such file or directory, scandir '.../vendor/fugit/v1.12.1'
    staged: this commit changes the input of a generated file, and regenerating it failed. Run `pnpm papers --write`, stage what it writes, and commit again.

The advice does not help: `pnpm papers --write` fails the same way. The fix was
to link `vendor/{fugit/v1.12.1,mail/2.9.0,rake/v13.4.2}` from the main
checkout by hand.

## Acceptance criteria

- In a worktree whose `vendor/` lacks a version `vendor/sources.ts` names, a
  commit that triggers `pnpm papers --write` either links the missing clone
  from the main checkout (with the sha check `start-worktree.sh` makes) or
  stops with a message naming the missing source and a command that fixes it.
- That command works from the worktree and shares the linking code with
  `start-worktree.sh`.
- A test covers a missing version directory.
