---
title: "Move the drafts with one clear package"
status: draft
updated: 2026-12-14
rfc: "0000-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [tasks-cli-refuses-retired-buckets, trailmap-deviations-page-reads-package-rfcs]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

362 of the 604 drafts have one package by tag (67) or by cited paths (295), across 37 package RFCs. The snapshot is in this RFC's `destinations.md`.

## Acceptance criteria

- [ ] The list is regenerated from the live database first; the snapshot is out of date by then.
- [ ] Each story placed by path is read before it moves. One that is really about another package goes there, and one that is already fixed is closed with a reason.
- [ ] Moves use `pnpm tasks rehome <ids…> --to <rfc>`, one batch per package RFC.
- [ ] No `ready`, `blocked`, `claimed` or `in-progress` story moves.
- [ ] Each held draft is marked `ready` in place, or moved and noted for a hand spawn.
- [ ] Before the two writebook stories move, `writebook-adopts-app-parity` depends on them in `deps` and no longer has 0142 in `deps-rfc`.
- [ ] Main passes `pnpm validate` after the last batch.

## Notes

`rehome` pushes to main and ingests on every call. Start with one small package and check it in trailmap before the large batches (ruby-compat 140, trailties 61, activerecord 61). Re-read a story's status just before moving it.
