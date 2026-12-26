---
title: "The documented PR size command counts the root pnpm-lock.yaml"
status: in-progress
updated: 2026-12-26
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: trails#11869
claim: "2026-12-26T00:14:30Z"
assignee: "size-command-counts-the-root-lockfile"
blocked-by: null
closed-reason: null
---

## Context

`docs/parity-gates.md:13` ("Size") gives the command that measures a PR against the LOC ceiling:

```bash
git diff --shortstat origin/main...HEAD -- ':!**/pnpm-lock.yaml' ':!**/__snapshots__/**' ':!**/*.md' …
```

Without the `glob` pathspec magic, `**/pnpm-lock.yaml` must match a path that contains a `/`, so the root `pnpm-lock.yaml` is still counted, although the section and CLAUDE.md ("Size") say lockfiles are exempt. `':!**/*.md'` misses root `.md` files the same way.

Seen on trails#11838: the documented command counted 9 more lines than the exempt-lockfile count, 1007 against 998 of a 1000 LOC ceiling, and the reviewer and the author reported different sizes.

This is a tooling fix with no Rails counterpart.

## Acceptance criteria

- [ ] The command in `docs/parity-gates.md` uses `':(exclude,glob)**/pnpm-lock.yaml'` and `':(exclude,glob)**/*.md'` (or an equivalent that matches root files), and the other exclusions are checked the same way.
- [ ] On a branch that changes only the root `pnpm-lock.yaml` and a root `.md` file, the command reports no changes.
- [ ] Any other copy of the command in the repo is corrected too.
