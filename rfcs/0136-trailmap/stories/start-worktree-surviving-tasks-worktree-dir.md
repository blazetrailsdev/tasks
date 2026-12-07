---
title: "start-worktree --branch: a surviving tasks worktree dir defeats tasks-branch reuse"
status: draft
updated: 2026-12-07
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#258 (mirroring trails#10866) makes `scripts/start-worktree.sh --branch`
reuse a surviving `tasks-<name>` branch: `git worktree prune`, then
`git worktree add -B tasks-<name> "$TASKS_WT" origin/main`
(trailmap `scripts/start-worktree.sh:164-170`; trails `scripts/start-worktree.sh:290-296`).

If the old tasks worktree DIRECTORY still exists (`$TASKS_WORKTREES_ROOT/<name>`),
prune keeps its registration, `add -B` fails with "already used by worktree",
the branch is not moved, and the agent silently falls back to the canonical
tasks checkout. The "reusing ... reset to origin/main" line is also printed
before the add, so it reports a reset that never happened. Raised in review on
trailmap#258; unknown whether the trailmap reaper removes tasks worktrees when
it removes a code worktree (trails' script notes removing a code worktree does not).

## Acceptance criteria

- [ ] Determine whether reaping a session can leave `$TASKS_WORKTREES_ROOT/<name>` behind.
- [ ] If so, either the reaper removes the tasks worktree (`git worktree remove --force`)
      or `start-worktree.sh --branch` removes a surviving tasks worktree for `<name>`
      before `add -B`, in both trailmap and trails scripts.
- [ ] The "reusing" log line is printed only after `worktree add` succeeds.
- [ ] A test covers a respawn where the old tasks worktree directory still exists.
