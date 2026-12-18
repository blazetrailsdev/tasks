---
title: "release-dialog-reads-main-ci-and-the-version-honestly"
status: in-progress
updated: 2026-12-18
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 110
pr: trailmap#280
claim: "2026-12-18T19:40:20Z"
assignee: "release-run-page-npm-banner-tracks-the-live-link"
blocked-by: null
closed-reason: null
---

**Repo:** trailmap. The `rails/` twin has no `/releases` (`rails/DEVIATIONS.md`, "`/releases` is trails-only").

## Context

The New release dialog for alpha0.14 showed "56 commits", "No new packages" and "main's CI is running". Problems:

- On a busy `main`, "running" is the usual state and tells the operator nothing. The last completed CI run, 093cedb, was green, and only `gh` showed that.
- "You will be needed to approve each new package on npm" appeared even with no new packages. In fact the operator approved npm four times anyway; see `bootstrap-asks-npm-nothing-when-nothing-is-new`.
- Start was not disabled or warned while `main` was running.
- The prefilled version wasn't checked against npm or existing tags.
- On the two retries, nothing said a run of this version had just failed.
- "56 commits" is a bare link, with no summary of the packages touched or feat/fix counts.

## Acceptance criteria

- `main`'s CI shows "running (last completed: green at <sha7>, <age>)" and links both runs.
- The npm line appears only when Pre-flight's own logic says a package is new (or a Trusted Publisher needs checking), and it names those packages.
- The version is checked against npm and git tags, and a taken version disables Start with the reason.
- A recent failed run of the same version is shown in the dialog, with its failing step.
- The dialog summarises the commits: packages touched, and feat/fix counts from conventional-commit subjects.
