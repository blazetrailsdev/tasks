---
title: "tasks-validate-0296-duplicates-0123-story-ids"
status: in-progress
updated: 2026-12-15
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: tasks#436
claim: "2026-12-15T20:38:10Z"
assignee: "tasks-validate-0296-duplicates-0123-story-ids"
blocked-by: null
closed-reason: null
---

## Context

`pnpm validate` fails on tasks `main` with 64 errors, which turns every tasks PR red (seen first on tasks#434). There are two kinds:

- 51 stories exist in both `rfcs/0296-activerecord/stories/` and `rfcs/0123-blocked-convergence-holding/stories/` under the same id ("duplicate story id"). The two copies have different content.
- 3 stories in 0296 use cluster `convergeable`, which `0296-activerecord/README.md` does not declare (it declares `[packages, findings]`): `relation-layer-with-connection-receipts-are-not-the-tosql-sites`, `test-adapter-pool-configuration-helpers-fold-into-inline-pool-setup`, `with-connection-sync-is-a-lease-no-claude-md-section-ratifies`.

They look like a move from 0123 to 0296 that copied the stories without removing the originals. Recent `state: sync` commits (483c044b6, 048a1ec4d, d4b73f6ee) touched both directories.

## Acceptance criteria

- Each of the 51 ids exists in one RFC only. Choose which copy wins using the DB state, and `git rm` the other.
- The `convergeable` cluster is declared in 0296, or the 3 stories are moved off it.
- `pnpm validate` passes on main.
