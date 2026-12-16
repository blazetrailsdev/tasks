---
title: "A local boot can show audit reports from production's blobs, read-only"
status: draft
updated: 2026-12-16
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap (README "ringo stub" / boot section, `config/storage.ts`).

## Context

Taking trailmap#277's screenshots, a local boot against the live tasks database (`TASKS_DATABASE=<tasks>/.git/tasks.db bin/trails server`) listed all 86 audits. Every audit page, though, said "The report … could not be read: its file is missing", and `/raw` returned 404. The audit rows live in the tasks database, but their Active Storage blobs live in production's `local` service root, `/var/lib/dokku/data/storage/trailmap-queue` (dokku storage mount to `/app/storage`). `config/storage.ts`'s `local` root is the worktree's own `storage/`. To show a real report I had to symlink the production blob directories into the worktree's `storage/` by hand and delete the links afterwards.

## Acceptance criteria

- A documented, read-only way to boot against production's audit blobs for screenshots. For example, an env var such as `ACTIVE_STORAGE_ROOT` read by `config/storage.ts`'s `local` service, or a README recipe that needs no hand-made symlinks.
- It never writes into the production directory: a read-only mount, or a service configured read-only.
- The README's screenshot instructions mention it next to the ringo stub.
