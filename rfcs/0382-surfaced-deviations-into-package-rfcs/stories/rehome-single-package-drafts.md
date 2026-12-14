---
title: "Move the drafts with one package tag"
status: draft
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [tag-single-package-drafts, trailmap-deviations-page-reads-package-rfcs]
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

After `tag-single-package-drafts`, about 362 of the 604 drafts carry one package tag, across 37 package RFCs. The snapshot is in this RFC's `destinations.md`.

## Acceptance criteria

- [ ] The list is every draft in the five RFCs with exactly one `packages:` tag, read from the live database.
- [ ] Moves use `pnpm tasks rehome <ids…> --to <rfc>`, one batch per package RFC.
- [ ] No `ready`, `blocked`, `claimed` or `in-progress` story moves.
- [ ] Each held draft is marked `ready` in place, or moved and noted for a hand spawn.
- [ ] Links to moved files are updated: `rfcs/<bucket>/stories/<id>` paths and `<bucket>/<id>` mentions in trails, trailmap and the tasks repo. Test fixtures are left alone.
- [ ] Main passes `pnpm validate` after the last batch.

## Notes

`rehome` pushes to main and ingests on every call. Start with one small package and check it in trailmap before the large batches (ruby-compat 140, trailties 61, activerecord 61). Re-read a story's status just before moving it.

The destination is the first entry in `packages:`, with three exceptions that are not package work (open question 2):

| Story                                                                    | Destination                    |
| ------------------------------------------------------------------------ | ------------------------------ |
| `release-bootstrap-checks-release-version-and-repairs-trusted-publisher` | `0378-release-experience`      |
| `trailties-ci-matrix-shrinks-after-plain-node-child`                     | `0380-ci-and-dev-time-round-3` |
| `trailmap-boots-in-process-under-vitest`                                 | `0136-trailmap`                |
