---
title: "Open the version-bump PR for a package merged after the release tag"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
blocked-by: null
closed-reason: null
---

## Context

After v0.1.0-alpha0.19 was released, `main` went red because `packages/state-machines` was still at alpha0.18, and nothing opened the version-bump PR. trails#11865 fixed the version by hand (story red-1f3ad603).

Order of events on 2026-12-25: trails#11859 merged and `release-tag.yml` tagged it `v0.1.0-alpha0.19` (4b7548744e, 21:19Z). trails#11860 added the package at alpha0.18 and merged at 21:40Z, after the tag. "share one lockstep version" (`scripts/package-publish-shape.test.ts:38`) then failed on the next completed `main` run.

Neither existing guard covers a package that lands after the tag:

- `scripts/release/lockstep-check.sh` and `recheck-release-prs.sh` (trails#11800) guard the release PR, not the PR that adds a package.
- The `bump` job in `.github/workflows/release-tag.yml` (trails#11820) runs only when `needs.tag.outputs.version` is set. The "Tag the version if it has no tag" step sets it only when it creates the tag, or when the existing tag is on `GITHUB_SHA`. The push of trails#11860 did run the workflow (run 51852045833), but the tag was on an older commit, so the output was empty and `bump` was skipped.

`scripts/release/open-version-bump-pr.sh` also exits when a PR from `ci/release-version-<version>` already exists in any state, so a second late package after a merged bump PR would open nothing.

Repo tooling with no Rails counterpart, not a Rails deviation.

## Acceptance criteria

- When a push to `main` adds or leaves a public package at a version other than `packages/trails`' and that version is already tagged on an earlier commit, the version-bump PR is opened, or the PR that adds the package cannot merge at the old version.
- A second late package for the same version, after the first bump PR merged, is handled too. An open bump PR is not duplicated.
- No PR is opened when every public package is at the version.
- The decision is covered by a test beside `scripts/release-lockstep.test.ts` that fails before the change.
- `docs/releasing.md` step 2 describes the new behavior.
