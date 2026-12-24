---
title: "tasks ingest --to refuses a commit the checkout does not have, instead of skipping its stories"
status: done
updated: 2026-12-24
rfc: "0403-agent-dev-loop-round-2"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: tasks#471
claim: "2026-12-24T18:45:37Z"
assignee: "tasks-ingest-to-refuses-a-commit-ahead-of-the-checkout"
blocked-by: null
closed-reason: null
---

## Context

This is in the tasks repo. `tasks ingest --to <sha>` skips the pull (`src/ingest.ts:234`), diffs the watermark against `<sha>` (`changedPaths(tasksDir, from, to)`), but reads each changed file from the working tree, and then stores `<sha>` as `last_ingested_sha`. Nothing checks that `<sha>` is what the working tree has checked out.

With a `<sha>` ahead of the checkout, a story added after the checkout's HEAD is in the diff but not on disk, so no row is created, and the watermark still moves past it. Later ingests start after it and never look again. This happened on 2026-12-23 during trailmap#290: the shared checkout was behind `origin/main`, `ingest --to` was given the newer commit, and the watermark moved past 15 stories. It was found and restored by hand.

The existing guard covers only a watermark that is no longer in history (`isAncestor`, `src/ingest.ts`), not one ahead of the tree.

## Acceptance criteria

- [ ] `ingest --to <sha>` refuses, exits non-zero and leaves the watermark alone when `<sha>` is not the checkout's HEAD or an ancestor of it.
- [ ] The error names both commits and says to update the checkout, or run `tasks ingest` without `--to`.
- [ ] A test gives it a commit ahead of HEAD that adds a story, and asserts that the watermark is unchanged and a later plain ingest creates the row.
