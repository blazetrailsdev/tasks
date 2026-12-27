---
title: "parity staged crashes on an untracked symlink to a directory"
status: draft
updated: 2026-12-27
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/staged.ts:119` (`unstaged`) reads every untracked path with `readFileSync`. An untracked symlink to a directory is listed by `git ls-files --others` as a file, passes `existsSync`, and makes the read raise `EISDIR: illegal operation on a directory, read`. The pre-commit hook then refuses every commit with a stack trace that does not name the path. Met in `blazetrailsdev/sidekiq`, whose worktree script links the vendored gem from the main checkout.

## Acceptance criteria

- [ ] `parity staged` passes in a checkout with an untracked symlink to a directory, with a test.
- [ ] A change to where that link points is still seen as an unstaged change.
