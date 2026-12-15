---
title: "Move the stories in 0123"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [tag-holding-stories]
deps-rfc: []
est-loc: 0
priority: null
pr: tasks#433
claim: "2026-12-14T22:51:14Z"
assignee: "check-blockers-moved-from-buckets"
blocked-by: null
closed-reason: null
---

## Context

After `tag-holding-stories`, every open story in `0123-blocked-convergence-holding` has a destination: the first entry in its `packages:`, or the exception list in that story's PR.

All 25 ready stories in 0123 waited on an unfinished dep on 2026-12-14, so none was claimable. In a package RFC a ready story shows as `draft` and does not enter the queue when its deps clear.

## Acceptance criteria

- [ ] Moves use `pnpm tasks rehome <ids…> --to <rfc>`, one batch per destination, one call at a time. Each story's status is read again just before its batch.
- [ ] No claimed, in-progress or claimable story moves.
- [ ] Every moved story keeps its status, `blocked-by` and deps.
- [ ] Ready stories that go to a package RFC are listed for a hand spawn, with the deps they wait on.
- [ ] 0123 holds nothing but stories the second criterion keeps there.
- [ ] Links to moved files are updated: `rfcs/<source>/stories/<id>` paths and `<source>/<id>` mentions in trails, trailmap and the tasks repo. Test fixtures are left alone.
- [ ] Main passes `pnpm validate` after the last batch.

## Notes

`rehome` pushes to main and ingests on every call. Start with one small package.
