---
title: "Decide a package for the other trailties drafts and move them"
status: claimed
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [rehome-single-package-drafts]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2026-12-14T15:59:35Z"
assignee: "agent-prompts-name-package-rfcs"
blocked-by: null
closed-reason: null
---

## Context

66 drafts in 0142 have no single package. Two of them are `writebook-enroll-in-parity-api` and `writebook-parity-app-in-ci`. `writebook-adopts-app-parity` waits for those two through a `deps-rfc` on 0142. They are listed under "Undecided" in this RFC's `destinations.md`; regenerate the list first.

## Acceptance criteria

- [ ] Every remaining draft is tagged by PR with the package whose code changes listed first, or closed with a reason. The estimate covers this PR.
- [ ] The tagged drafts then move with `pnpm tasks rehome <ids…> --to <rfc>`, one batch per package RFC.
- [ ] `scripts` stories follow the answer to open question 2.
- [ ] First, before any of these drafts move: `writebook-adopts-app-parity` has both writebook stories in `deps` and no longer has 0142 in `deps-rfc`, so 0142 cannot satisfy it by closing early.
- [ ] Links to moved files are updated: `rfcs/<bucket>/stories/<id>` paths and `<bucket>/<id>` mentions in trails, trailmap and the tasks repo. Test fixtures are left alone.
- [ ] No `ready`, `blocked`, `claimed` or `in-progress` story moves.
- [ ] No draft is left in the buckets this story covers.
- [ ] Main passes `pnpm validate` after the last batch.
