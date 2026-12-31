---
title: "Correct the parity README's section on setting up a repository"
status: in-progress
updated: 2026-12-31
rfc: "0332-parity"
cluster: packages
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12108
claim: "2026-12-31T03:09:23Z"
assignee: "parity-inlined-from-pairs-a-module-that-only-a-module-includes"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/README.md`, sections "Running in another repository" and "Setting up a repository", was checked against the first repository set up from it (RFC 0409). It worked, with these gaps:

1. `tokenRenames` is not mentioned. Without an `rb` row, an expected file name in a test folds to the text `undefined` (`expected-file-names-fold-without-an-rb-token-rename`).
2. `parity/assertion-receipts.ts` is not mentioned anywhere in the file, although `lib/test-compare/assertion-receipts.ts` reads it from a root `parity/` and a port needs it as soon as a Ruby assertion has no TypeScript counterpart.
3. The CI block lints after `parity comparison` in one job. A repository that lints in a job of its own gets no Rails-private manifest there. It needs `parity comparison --only=privates-manifest` first, which the section does not say.
4. A worktree that links `vendor/` clones from another checkout makes `parity staged` crash unless the link is ignored: `vendor/*/` ignores a directory and not a symlink, `vendor/*` ignores both (`parity-staged-crashes-on-a-symlink-to-a-directory`).

The first push, which has no config in its base commit, is already in `parity-changed-works-when-the-base-commit-has-no-parity-config`.

## Acceptance criteria

- [ ] The section covers each of the four, or the story named beside it has made it unnecessary.
- [ ] `scripts/parity-standalone/run.sh` still passes on what the section says.
