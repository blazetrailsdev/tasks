---
title: "The release run page says a runner died, and offers a way on"
status: in-progress
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trailmap#289
claim: "2026-12-23T00:37:57Z"
assignee: "release-run-page-has-a-way-on-after-a-dead-runner"
blocked-by: null
closed-reason: null
---

## Context

**Repo:** trailmap (`/releases` is trails-only, `rails/DEVIATIONS.md`).

On v0.1.0-alpha0.17 ringo's runner died at 19:05:49 UTC on 2026-12-22 with trails#11720 open. The run page then offered neither Resume nor Retry. Its badge said "running", its clock kept counting, and it told the operator to "merge when green", though no release candidate had been published and no trailmap bump PR existed. The only way on was New release with the same version, which the page did not say.

- `runBadge` (`app/models/release.ts`) returns "running" whenever `going` is true, and `followOnGithub` (`app/models/release-github.ts`) sets `going` for any open release PR. It names a stopped runner only when ringo's row has a `failedStep`, which a killed run lacks.
- `app/controllers/releases-controller.ts:259` shows Retry only when the badge is "failed", and `:261` shows Resume only when ringo says `resumable`.
- `app/views/releases/show.html.tse:73` prints "The rest is yours: merge when green" without looking at the Release candidate and trailmap bump steps.

ringo's half, making such a run resumable, is `ringo-restart-does-not-end-a-running-release`.

## Acceptance criteria

- When the runner has stopped before CI and the release PR is open, the badge says the runner stopped and at which step, also for a run with no `failedStep`.
- The page always offers one action for that state: Resume when ringo offers it, otherwise a new run of the same version, with a line saying it force-pushes the release branch.
- "Merge when green" appears only if the release candidate and trailmap's bump PR exist, or were skipped. Otherwise the page names what is missing.
- Tests cover a run killed at Release candidate with its PR open.
