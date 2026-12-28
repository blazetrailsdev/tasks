---
title: "A tasks ingest fails at once on git's transient 'could not write index'"
status: draft
updated: 2026-12-28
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

On 2026-12-28 two `ingest` runs of `TasksSyncJob` in the production worker failed 11 seconds apart (03:04:32 and 03:04:43 UTC) with:

```text
[TasksSyncJob] tasks ingest exited 0: warning: could not sync main before ingest: git rebase: could not write index
```

The next run, at 03:05:41, succeeded, and so did every later one up to 13:19. So it was transient. The cause is not known: the disk was 49% used when checked later that day. Another git writing the shared checkout at the same moment is a guess (agents use it without trailmap's checkout lock), not something reproduced.

`runTasksCli` does not rerun it: `MET_INDEX_LOCK` (`app/models/tasks-cli.ts:25`) matches only `index\.lock|Cannot autostash`, so this error fails the job at once. `quietGit` (tasks `src/sync.ts:27`) keeps only git's first error line, so whatever git printed after it is lost.

Related: `tasks-sync-reruns-only-for-a-held-lock` narrows and spaces the reruns, and `tasks-export-survives-a-held-index-lock` adds retries in the tasks CLI. Neither covers this message.

## Acceptance criteria

- [ ] The cause is reproduced and named, or the failure keeps git's full stderr so that the next one can be diagnosed.
- [ ] If it is transient contention, an `ingest` that meets it is rerun with the same spacing and limit as a held lock, and still fails when it persists.
- [ ] A test covers one that clears and one that does not.
