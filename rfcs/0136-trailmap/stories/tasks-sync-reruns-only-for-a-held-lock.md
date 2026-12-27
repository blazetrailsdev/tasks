---
title: "A tasks ingest is rerun only for a held index.lock, with a pause between runs"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

From the review of trailmap#303, merged before this was fixed. `runTasksCli` (`app/models/tasks-cli.ts:109`) reruns an `ingest` whose stderr matches `MET_INDEX_LOCK` (`app/models/tasks-cli.ts:25`), and that pattern includes `Cannot autostash`. That message does not imply a held lock.

Reproduced with git 2.43.0: pop a stash that conflicts, then run `git rebase --autostash`. The index is unmerged, `.git/index.lock` does not exist, and git exits 128 with `Cannot save the current index state` and `fatal: Cannot autostash`. An autostash conflict, which tasks `src/sync.ts` (`rebaseOntoOriginMain`) only warns about, can leave the shared checkout like this.

In that state the wait for the lock returns at once, so `ingest` runs back to back with no sleep until the 30 s deadline, on every sync, holding the checkout lock.

The test fake is also unlike the real CLI (`test/controllers/tasks-cli-routes.test.ts:22`). It exits 1, while the real `ingest` catches the rebase failure and exits 0 with `warning: could not sync main before ingest: git rebase: ...` (tasks `src/ingest.ts:163`, `syncMain`).

## Acceptance criteria

- [ ] An `ingest` that fails with `Cannot autostash` over an unmerged index (`git ls-files -u` prints something) is not rerun.
- [ ] Reruns for a held lock are spaced by a sleep and limited in number.
- [ ] The test fake exits 0 with the real warning, for both the `index.lock` and the `Cannot autostash` wording.
- [ ] A test covers a `Cannot autostash` that persists and counts how often `ingest` ran.
