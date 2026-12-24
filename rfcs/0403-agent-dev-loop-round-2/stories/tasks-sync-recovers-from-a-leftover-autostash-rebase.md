---
title: "tasks sync recovers from an interrupted autostash rebase in the shared checkout"
status: done
updated: 2026-12-24
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: tasks#464
claim: "2026-12-24T01:14:32Z"
assignee: "tasks-sync-recovers-from-a-leftover-autostash-rebase"
blocked-by: null
closed-reason: null
---

## Context

Not a Rails deviation: `tasks` CLI tooling, in the tasks repo.

On 2026-12-23 the shared tasks checkout stopped syncing with GitHub for about nine hours. Its `.git/rebase-merge/` held one file, `autostash`, dated 07:32, and no rebase was running. Every later sync failed with "It seems that there is already a rebase-merge directory". A story pushed at 15:10 was on origin/main with no row in the database, main was 8 commits behind, and 3 `tasks export` commits had not been pushed.

`rebaseOntoOriginMain` (`src/sync.ts:32-41`) runs `git rebase --quiet --autostash origin/main`. A rebase killed after it wrote the autostash, before it wrote `head-name`, probably leaves this state; that was not reproduced. `syncMain` (`src/ingest.ts:161-167`) catches the failure, prints one warning and ingests the stale checkout, so nothing recovers and nothing escalates.

The autostash was one uncommitted story edit, in no stash list, so deleting the directory could have lost it. The repair was `git stash store` on the recorded sha, then moving the directory aside, then rebasing.

`sync-main-does-not-read-fetch-head` (RFC 0091) covers the `FETCH_HEAD` race, not this.

## Acceptance criteria

- [ ] A sync that finds `rebase-merge/` with only `autostash` in it, and no live rebase, stores that commit in `git stash list` under a named message, moves the directory aside, and syncs. It never deletes the autostash.
- [ ] A real rebase in progress (`head-name` present, or a live git process) is left alone.
- [ ] A `tasks new` whose story did not reach the database says so and exits non-zero, or names the command that finishes the job.
- [ ] A test builds the leftover directory and fails on the old code.
