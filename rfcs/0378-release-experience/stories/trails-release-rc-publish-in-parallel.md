---
title: "trails-release-rc-publish-in-parallel"
status: in-progress
updated: 2026-12-17
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 100
pr: trails#11539
claim: "2026-12-17T23:11:24Z"
assignee: "ringo-release-bump-waits-for-the-rc-on-npm"
blocked-by: null
closed-reason: null
---

**Repo:** trails (`.github/workflows/release.yml`).

## Context

alpha0.14's rc publish ran 85 `npm publish` calls one after another, from 16:47 to 16:54 UTC, at about 5 seconds each. ringo's rc-publish step took about 9 minutes. The final publish after the merge took just as long. The run page showed no progress meanwhile, and no link to the workflow run.

## Acceptance criteria

- The publish job publishes through a bounded pool (for example 8 at a time), keeping provenance and the `rc` / `alpha` dist-tag choice.
- One package's failure fails the job, listing every failed package, after the pool drains.
- The rc publish takes under 3 minutes for 85 packages.
- The run page's rc-publish step links the release.yml run and shows the rc version it waits for. That is a trailmap change, landed with this story or filed separately.
