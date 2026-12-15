---
title: "An open release PR keeps its run in progress, whatever its CI says"
status: done
updated: 2026-12-15
rfc: "0378-release-experience"
cluster: run-page
packages: []
deps: ["release-run-page-review-fixes"]
deps-rfc: []
est-loc: 200
priority: null
pr: trailmap#275
claim: "2026-12-15T17:59:42Z"
assignee: "release-branch-publish-is-protected"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap (trails app only: `/releases` has no `rails/` twin, `rails/DEVIATIONS.md`).

## Context

Operator, 2026-12-12: CI going red on a release PR does not fail the release. The PR is worked until it merges, and the release is in progress all that time.

On v0.1.0-alpha0.12 (trails#11379), ringo's script exited on red checks after 27m 29s. At 16:53 UTC, with the PR merged and `release.yml` publishing, the run page showed the CI step red and "failed", and an elapsed time still at 27m 29s for a run started at 15:06 UTC. The causes, in trailmap at 8bafe8b and unchanged on branch `release-run-page-review-fixes`:

- `followOnGithub` (`app/models/release-github.ts`) returns every step the log ended as the log left it, so `checks` stays failed after the PR goes green or merges.
- It returns early when the PR is not merged, so nothing is read from an open PR and `runBadge` (`app/models/release.ts`) says "failed".
- `app/views/releases/show.html.tse` ticks the clock only while ringo's own run is `running`, and otherwise prints ringo's `run.seconds`.

The rule is in the RFC's Design ("The PR decides the status"). This story holds whether or not ringo's red-checks runner is deployed: ringo can also restart mid-release.

## Acceptance criteria

- Once a run has a release PR and ringo has stopped, the PR's state and its head commit's checks are read from GitHub, for a version's newest run only.
- An open PR makes the run "running", on the run page and in the index's "Recent runs". Only a PR closed unmerged makes it "failed". A run that failed before it had a PR is still "failed".
- The CI step shows the PR's current checks: running, "red, being worked", or ok. It is ok once the PR has merged. The log's earlier red checks stay readable under the step.
- After the merge the run stays "running" until `release.yml` succeeds, then reads "published". If Tag or Publish fails, that step says failed and the header says the release needs attention.
- The elapsed time runs from the run's start until publish finishes, or until the PR closes unmerged, not until ringo stops.
- The page keeps polling while the PR is open, within the GitHub read cache.
- Tests cover: PR open with red checks, open with green checks, merged and publishing, published, closed unmerged, and failed before any PR.
