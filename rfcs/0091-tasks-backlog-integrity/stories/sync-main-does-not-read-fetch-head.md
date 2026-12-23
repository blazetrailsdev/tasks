---
title: "syncMain and pushMain rebase onto origin/main without reading FETCH_HEAD"
status: done
updated: 2026-12-22
rfc: "0091-tasks-backlog-integrity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: tasks#457
claim: "2026-12-22T23:35:27Z"
assignee: "cli-json-output-truncated-at-64kib-when-piped"
blocked-by: null
closed-reason: null
---

## Context

`syncMain` (`src/ingest.ts:159-169`) runs `git fetch origin main`, then `git pull --rebase --autostash origin main`, in the main checkout every agent shares. While RFC 0382's moves ran on 2026-12-14, 15 of 48 `tasks rehome` batches printed:

```text
fatal: Cannot rebase onto multiple branches.
warning: could not sync main before ingest
```

The likely cause, not proven: `git pull` reads its targets from `.git/FETCH_HEAD`, and another process fetching in the same checkout at that moment adds lines to it. `pushMain` (`src/export.ts:229-241`) has the same `pull --rebase` on its retry path. There a failure leaves the commit on local main, unpushed.

No move was lost: the catch is non-fatal and the next run synced. An ingest that skips the sync reads main's markdown as it was.

## Acceptance criteria

- [ ] `syncMain` and `pushMain` fetch, then rebase onto `origin/main` (`git rebase --autostash origin/main`), so neither reads `FETCH_HEAD`.
- [ ] A test syncs while a second fetch of another branch runs in the same repository, and no "multiple branches" failure is reported. It fails on the old code.
