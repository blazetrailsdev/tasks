---
title: "Decide a package for the other ruby-compat drafts and move them"
status: done
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [rehome-single-package-drafts]
deps-rfc: []
est-loc: 250
priority: null
pr: tasks#431
claim: "2026-12-14T17:10:37Z"
assignee: "triage-ruby-compat-remaining-drafts"
blocked-by: null
closed-reason: null
---

## Context

124 drafts in 0154 have no single package: 111 untagged and 13 with several tags. Read the list from the live database, not `destinations.md`, which is the snapshot from before tagging.

## Acceptance criteria

- [ ] Every remaining draft is tagged by PR with the package whose code changes listed first, or closed with a reason. The estimate covers this PR.
- [ ] The tagged drafts then move with `pnpm tasks rehome <ids…> --to <rfc>`, one batch per package RFC.
- [ ] `scripts` stories follow the answer to open question 2.
- [ ] Each held draft is marked `ready` in place, or moved and noted for a hand spawn. `location-to-s-renders-ruby-frame-format` and `model-test-extenders-include-model` are held.
- [ ] Links to moved files are updated: `rfcs/<bucket>/stories/<id>` paths and `<bucket>/<id>` mentions in trails, trailmap and the tasks repo. Test fixtures are left alone.
- [ ] No `ready`, `blocked`, `claimed` or `in-progress` story moves.
- [ ] No draft is left in the buckets this story covers.
- [ ] Main passes `pnpm validate` after the last batch.
