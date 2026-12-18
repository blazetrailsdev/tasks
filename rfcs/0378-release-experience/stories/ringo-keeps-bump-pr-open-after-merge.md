---
title: "ringo-keeps-bump-pr-open-after-merge"
status: claimed
updated: 2026-12-18
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 20
pr: null
claim: "2026-12-18T15:37:26Z"
assignee: "ringo-release-bump-waits-for-the-rc-on-npm"
blocked-by: null
closed-reason: null
---

## Context

ringo's `releaseScript` `cleanup` trap (btwebooks `webhook/releases.go:278-283`) closes trailmap's bump PR on any non-zero exit. That includes a `release-tag` or `release` failure after the release PR merged. When the operator then finishes the release with "Tag & push by hand", the version is published, but the bump PR is closed with "failed or its release PR closed unmerged", and nothing re-pins it to the release. trailmap's run page (trailmap#278) shows `consumer` pending for that run.

## Acceptance criteria

- The trap closes the bump PR only when the release PR did not merge (from `merge` back), not on a failure after the merge.
- A tag run (`releaseTagScript`) that publishes re-pins the open bump PR to the release, marks it ready and logs `::release-consumer` and `consumer` steps, as `releaseScript` does after Publish.
- A test in `webhook/releases_bump_test.go` covers both.
