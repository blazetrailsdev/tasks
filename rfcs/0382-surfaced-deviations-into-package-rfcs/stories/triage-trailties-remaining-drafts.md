---
title: "Decide a package for the other trailties drafts and move them"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [rehome-single-package-drafts]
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

Five drafts in 0142 have several `packages:` tags, and none is untagged; the other undecided ones were tagged with one package along with `tag-single-package-drafts`. The first tag is the destination. Read the list from the live database, not `destinations.md`, which is the snapshot from before tagging.

## Acceptance criteria

- [ ] Every remaining draft is tagged by PR with the package whose code changes listed first, or closed with a reason. The estimate covers this PR.
- [ ] The tagged drafts then move with `pnpm tasks rehome <ids…> --to <rfc>`, one batch per package RFC.
- [ ] `scripts` stories follow the answer to open question 2.
- [ ] Links to moved files are updated: `rfcs/<bucket>/stories/<id>` paths and `<bucket>/<id>` mentions in trails, trailmap and the tasks repo. Test fixtures are left alone.
- [ ] No `ready`, `blocked`, `claimed` or `in-progress` story moves.
- [ ] No draft is left in the buckets this story covers.
- [ ] Main passes `pnpm validate` after the last batch.
