---
title: "The release run page follows a release that was finished outside its run"
status: in-progress
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trailmap#289
claim: "2026-12-23T00:38:01Z"
assignee: "release-run-page-follows-a-release-finished-elsewhere"
blocked-by: null
closed-reason: null
---

## Context

**Repo:** trailmap.

v0.1.0-alpha0.17's run failed at Tag on 2026-12-22. trails#11722 then fixed the versions, `release-tag.yml` tagged f76b60a457, and `release.yml` ran on that tag at 20:13:51 UTC, then again at 21:24:21, when it passed.

A tab left open on the failed run stopped polling, so at 21:05 it still said "Tag failed" and "tag: not yet". Loaded fresh, the pages were wrong in other ways:

- The newest run's badge said "published" while its Publish step said "failed", after the re-run had passed.
- The header linked 7152dbd754, the release PR's merge, not the tagged commit.
- The earlier run said "needs attention" and offered "Tag & push by hand" for a version already tagged and published.

The causes:

- `followOnGithub` (`app/models/release-github.ts`) keeps any step the log ended (`if (step.ended) return step`), so a Tag that ringo logged as failed stays failed after a later commit is tagged. It looks for `release-tag.yml` runs only on the release PR's merge commit.

Re-pinning the bump PR on request is `ringo-repins-the-bump-pr-on-request`.

## Acceptance criteria

- When `v<version>` exists on GitHub, the page shows Tag as ok with the tagged commit, whatever the log said, and keeps the log's failure readable under the step.
- Publish follows the newest `release.yml` run on that tag, including a re-run.
- Retry and "Tag & push by hand" are not offered once the tag exists.
- If the version is on npm and trailmap's bump PR still pins its release candidate, the page says so.
- The page of a run that ended between its merge and its publish keeps checking.
- Tests cover a run whose Tag failed and whose version was tagged on a later commit.
