---
title: "The release run page keeps polling through GitHub's gaps, and an older failed run stays failed"
status: done
updated: 2026-12-15
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 480
priority: null
pr: trailmap#275
claim: "2026-12-15T17:59:42Z"
assignee: "release-branch-publish-is-protected"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap (trails app only: `/releases` has no `rails/` twin, `rails/DEVIATIONS.md`).

## Context

trailmap#271 merged (8bafe8b) at c39e037, before the fixes for its review were pushed. `main` has these defects:

1. `app/controllers/releases-controller.ts` `show` calls `followOnGithub` for every run that is not running, and `runBadge` (`app/models/release.ts`) says published on any `release` step `ok`. An older failed run that shares its PR with a retry reads "published" on its page and "failed" on the index.
2. When `followOnGithub` throws, the answer carries `data-run-status="failed"`, so `pollAction` (`app/assets/javascripts/release-live.js`) reloads into a page with no `#releaseConfig`. One GitHub timeout ends live updates.
3. Polling needs a step with a `url` in state `running`. Between the merge and release-tag.yml's run, and between Tag and release.yml's run, none has one, so the page goes static.
4. `plan` builds `released` without `catalog.unread`, so a package npm would not give is announced as published for the first time.
5. The CI step's note and the dialog say red checks start an agent. ringo's deployed script exits on red checks.
6. Nothing tests the dialog's `loadPlan`, where Start is disabled. With an unread log the header says "not yet" for things nobody checked.

The fixes, with tests, are on trailmap branch `release-run-page-review-fixes`, one commit on top of 8bafe8b. Typecheck, eslint and the release and view tests pass there. It needs a PR and a review.

## Acceptance criteria

- Only a version's newest run is followed on GitHub; a two-runs-one-version test holds it.
- A failed GitHub read keeps the page polling, and failures are cached so polling cannot spend a rate limit.
- A merged release whose next workflow run has not appeared keeps polling, for at most 15 minutes.
- Packages npm did not give are named as unread, never as new.
- The copy matches the ringo that is deployed.
- `loadPlan` is tested: Start disabled while loading, disabled with the reason, enabled when the plan cannot be read.
