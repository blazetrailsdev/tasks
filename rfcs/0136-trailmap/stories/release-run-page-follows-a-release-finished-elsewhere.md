---
title: "The release run page follows a release that was finished outside its run"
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

**Repo:** trailmap, and ringo (btwebooks `webhook/releases.go`) for the re-pin.

v0.1.0-alpha0.17's run failed at Tag on 2026-12-22. trails#11722 then fixed the versions, `release-tag.yml` tagged f76b60a457, and `release.yml` ran on that tag at 20:13:51 UTC. At 21:05 the run page still said "needs attention: Tag failed", "tag: not yet" and "release.yml run: not yet", with Publish pending, and offered "Retry v0.1.0-alpha0.17".

- `followOnGithub` (`app/models/release-github.ts`) keeps any step the log ended (`if (step.ended) return step`), so a Tag that ringo logged as failed stays failed after a later commit is tagged. It looks for `release-tag.yml` runs only on the release PR's merge commit.
- Because ringo's run was over, nothing re-pinned trailmap#287 from the release candidate to the release. ringo's `repin_consumer` (`webhook/releases.go:624`) runs only at the end of its own release or tag run, so it was done by hand.

## Acceptance criteria

- When `v<version>` exists on GitHub, the page shows Tag as ok with the tagged commit, whatever the log said, and keeps the log's failure readable under the step.
- Publish follows the newest `release.yml` run on that tag, including a re-run.
- Retry and "Tag & push by hand" are not offered once the tag exists.
- If the version is on npm and trailmap's bump PR still pins its release candidate, the page says so and offers an action that has ringo run the re-pin.
- Tests cover a run whose Tag failed and whose version was tagged on a later commit.
