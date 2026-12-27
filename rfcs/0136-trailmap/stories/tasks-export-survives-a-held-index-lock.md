---
title: "tasks export commits what it rewrote when it meets a held index.lock"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`src/export.ts` (`exportState`'s `git add` and `git commit`) and `src/sync.ts` (`quietGit`, used by `rebaseOntoOriginMain`) run git once. When another git holds the checkout's `.git/index.lock`, they fail.

trailmap waits for the lock before it starts `ingest` or `export`, and reruns an `ingest` that met it midway (`tasks-sync-survives-a-deploy`). It cannot rerun an `export`: by the time `git add` fails, export has rewritten the story files, so a second run compares the files with the database, finds nothing changed, commits nothing and exits 0. The same holds for the next hourly run, so those edits stay uncommitted in the checkout until a later change touches the same files.

`git rebase --autostash` on a dirty tree reports a held lock only as `fatal: Cannot autostash`.

## Acceptance criteria

- [ ] The `git add`, `git commit` and rebase that `ingest` and `export` run are retried for a short time when `index.lock` is held.
- [ ] An `export` whose earlier run rewrote files and could not commit them commits them on the next run.
- [ ] Tests cover a lock that is released, one that is not, and that next run.
