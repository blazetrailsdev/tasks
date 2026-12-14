---
title: "Move the drafts with one package tag"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [tag-single-package-drafts, trailmap-deviations-page-reads-package-rfcs]
deps-rfc: []
est-loc: 0
priority: null
pr: tasks#430
claim: "2026-12-14T15:59:35Z"
assignee: "agent-prompts-name-package-rfcs"
blocked-by: null
closed-reason: null
---

## Context

After `tag-single-package-drafts`, 465 of the 599 drafts still open carry one tag. They go to 38 package RFCs and three active ones. Read the list from the live database, not `destinations.md`, which is the snapshot from before tagging.

Two of them, `writebook-enroll-in-parity-api` and `writebook-parity-app-in-ci`, are what `writebook-adopts-app-parity` waited for through a `deps-rfc` on 0142.

## Acceptance criteria

- [ ] First, before either writebook draft moves: `writebook-adopts-app-parity` has both writebook stories in `deps` and no longer has 0142 in `deps-rfc`, so 0142 cannot satisfy it by closing early.
- [ ] The list is every draft in the five RFCs with exactly one `packages:` tag, read from the live database.
- [ ] Moves use `pnpm tasks rehome <ids…> --to <rfc>`, one batch per package RFC.
- [ ] No `ready`, `blocked`, `claimed` or `in-progress` story moves.
- [ ] Each held draft is marked `ready` in place, or moved and noted for a hand spawn. `base-includes-api-not-extends-model` is one.
- [ ] Links to moved files are updated: `rfcs/<bucket>/stories/<id>` paths and `<bucket>/<id>` mentions in trails, trailmap and the tasks repo. Test fixtures are left alone.
- [ ] Main passes `pnpm validate` after the last batch.

## Notes

`rehome` pushes to main and ingests on every call. Start with one small package and check it in trailmap before the large batches (ruby-compat 150, trailties 95, activerecord 77). Re-read a story's status just before moving it.

The destination is the first entry in `packages:`, with three exceptions that are not package work (open question 2):

| Story                                                                    | Destination                    |
| ------------------------------------------------------------------------ | ------------------------------ |
| `release-bootstrap-checks-release-version-and-repairs-trusted-publisher` | `0378-release-experience`      |
| `trailties-ci-matrix-shrinks-after-plain-node-child`                     | `0380-ci-and-dev-time-round-3` |
| `trailmap-boots-in-process-under-vitest`                                 | `0136-trailmap`                |
