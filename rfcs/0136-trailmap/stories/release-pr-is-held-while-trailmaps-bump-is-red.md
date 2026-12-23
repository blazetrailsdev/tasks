---
title: "A release PR cannot merge while trailmap's bump PR is red"
status: draft
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

**Repo:** ringo (btwebooks `webhook/releases.go` at 20cc555), trailmap and trails.

trailmap's bump PR is the release candidate's smoke test, but nothing stops the release PR from merging while it is red. `ready()` (`webhook/releases.go:536`) requires both PRs to be green, and only decides whether ringo prints `::release-ready`.

On v0.1.0-alpha0.17, trails#11720 merged at 19:31:58 UTC on 2026-12-22, 7 seconds after its own CI passed, while trailmap#287 was red on typecheck, image and gate. GitHub showed trails#11720 as mergeable, and trailmap's run page showed CI as ok. The cause that time was one trailmap test importing `DebugExceptions`, which trails#11653 had removed on purpose. A real framework bug would have been released the same way.

trailmap#289 does the page's half: it shows the bump PR's checks under CI and says not to merge while they are red. Holding the merge on GitHub is still to do.

## Acceptance criteria

- trails' release PR carries a status for trailmap's bump PR: pending until that PR's checks finish, then its result. It names the PR and links to it.
- The release PR cannot merge while that status is pending or red. Other trails PRs are not affected.
- A release run without a trailmap checkout does not wait for a status that will never come.
- The operator can override it when the fix belongs in trailmap, and `docs/releasing.md` says how.
- trailmap's run page shows the bump PR's checks beside CI, and does not call the release PR ready while they are red.
