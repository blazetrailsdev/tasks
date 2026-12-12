---
rfc: "0000-release-experience"
title: "A daily trails release that tells its operator what it needs, and when"
status: draft
created: 2026-12-12
updated: 2026-12-12
owner: "@deanmarano"
packages:
  - scripts
  - web-push
clusters:
  - run-page
  - ringo-runner
  - release-push
related-rfcs:
  - "0136-trailmap"
  - "0061-ci-failures"
---

# RFC — A daily trails release that tells its operator what it needs

## Summary

Cut a trails alpha every day at 18:00 from ringo, and make the release
experience hands-off except for the moments that need a person. Those are an
npm authentication and the merge, and both arrive as web pushes. Fix the
trailmap run page so it shows what the run is actually doing.

## Motivation

v0.1.0-alpha0.11 was released on 2026-12-11 through trailmap's `/releases`
page, observed step by step, with screenshots. It shipped, but only because the
operator watched the log and stepped in at each wall:

- **ringo's step names do not match trailmap's.** ringo prints `checkout`,
  `install`, `bootstrap-dry-run`, `bootstrap`, `version`, `commit`, `push`,
  `pr`, `checks`, `merge`, `release-tag` and `release`. trailmap's
  `RELEASE_STEPS` expects `pr`, `ci`, `merge`, `preflight`, `bootstrap`, `tag`
  and `publish`. CI, Pre-flight, Tag and Publish can therefore never leave
  "pending". The fixed list also draws Bootstrap fifth when it runs first, and
  describes Pre-flight as "on the merge commit" when it is a dry run on `main`.
- **"Red starts an agent on the PR" is promised and not implemented.** The
  runner's `gh pr checks --watch … || exit 1` ends the run. Quickstart went red
  on trails#11360, no agent came, and the operator fixed it by hand. After the
  merge, nothing watched Tag and Publish, so the run page never saw them.
- **Each first-time npm publish asked for a browser approval, and nobody was
  told.** The approval link was printed only in the log. The first run's
  approval expired (`E404 …/-/v1/done`), Bootstrap failed, and the page still
  said "running" 13 minutes later.
- **Times labelled UTC are UTC−5.** The run started at 17:47 UTC and the page
  said "12:47 UTC".
- **The New release dialog shows nothing about what will ship.** It does not
  show the commit count, the new packages, or `main`'s CI. alpha0.11 was nearly
  started on a red `main` that a central fixer already owned.
- **Nothing bumps trailmap afterwards.** The first consumer of a release is
  still bumped by hand.

## Prior work

This builds on 0136-trailmap's `trailmap-releases-dashboard` (the `/releases`
pages) and `ringo-release-runner` (btwebooks `webhook/releases.go`, the
runner script), both done. It also builds on `/push-test` and the VAPID pair
that `bump-trailmap-to-the-alpha-that-publishes-web-push` brought.
0061-ci-failures' `release-bootstrap-npm-trust-asks-yes-no` and
`release-registry-check-races-npm-propagation` are the CI-side release fixes.
This RFC does not repeat them.

**Where each story lands.** `release-*` stories are trailmap (and its `rails/`
twin). `ringo-*` and `bootstrap-*` stories are ringo, in btwebooks. The
`trailmap-pr-*` story spans trails CI, ringo and trailmap.

## Design

**Run page (trailmap).** ringo's marker names become the vocabulary, and
trailmap draws steps in the order their start markers appear in the log, so
the two cannot drift. A failed step fails the run. The PR, tag and release.yml
links appear once they exist. The clock ticks. Times are UTC. Once the runner
has stopped watching, Tag and Publish fall back to GitHub's own state for the
merge commit.

**Runner (ringo).** Red checks spawn an agent on `release/v<v>` and the run
keeps watching, unless `main` is already red and the central fixer owns it.
The runner also scans its own log for npm auth links and for the move from
checks to merge, and posts each event to trailmap immediately.

**Daily release (ringo).** A cron runs at 18:00 local. It skips the day when
there are no commits since the last tag, when `main` CI is red, or when a run
is in flight. The version is the next alpha.

**Push (trailmap, both apps).** The operator subscribes from `/releases`. A
loopback-only endpoint takes ringo's events and pushes "Approve npm publish"
(tapping opens the link) and "Ready to merge" (tapping opens the PR).

**Bump PR (ringo).** After Publish, ringo opens trailmap's version-only bump
PR. The bump PR is opened **with the release PR, not after publish**, so the
two CIs run side by side. trails' CI on the release branch publishes a
`<v>-rc.<sha7>` snapshot under the `rc` dist-tag (trusted publishing,
`--provenance`). ringo opens trailmap's bump PR pinned to it, and trailmap's
CI tells the operator, before the merge, whether the release breaks its first
consumer. After Publish, ringo moves the pins to `<v>` and the PR merges. It
regenerates `tmp/openapi.json` and runs
`scripts/openapi-schema-loss.mjs`, and a loss blocks the bump in favour of a
trails fix. Red CI spawns an agent there too.

## Non-goals

- **Auto-merging the release PR:** the merge stays the operator's daily act,
  for now.
- **The remote-firefox driver losing its session mid-release:** that was a
  tool of the observation, not of the release, so it belongs to the driver's
  own repo.
- **A trailmap canary workflow on every prerelease:** rejected before. The rc
  bump PR exists only while a release is in flight.

## Alternatives considered

- **Keep trailmap's fixed step list and rename ringo's markers to match:**
  this keeps two lists that drift again. Rendering from the log does not.
- **Bump trailmap only after publish:** a consumer break is then found after
  the version is immutable on npm. The rc pin finds it while the release PR
  can still change.
- **Install trailmap from release-PR tarballs (CI artifacts):** artifacts need
  a GitHub token to download, and pnpm's lockfile then pins expiring URLs.
- **Push from ringo directly:** trailmap already holds the VAPID pair and a
  working `/push-test`. A second sender would need its own pair and its own
  subscriptions.

## Rollout

1. `release-run-page-follows-ringo-markers`,
   `release-times-labelled-utc-are-utc`, `release-run-fails-with-its-step`
2. `ringo-release-red-checks-spawn-an-agent`,
   `release-run-page-reads-github-after-merge`
3. `release-push-subscriptions`, `ringo-release-posts-operator-events`
4. `ringo-daily-release`, `release-dialog-shows-what-ships`
5. `trailmap-pr-opens-with-the-release-pr`, `ringo-release-opens-trailmap-bump`,
   `bootstrap-publishes-without-interactive-2fa`

## Verification

Seven consecutive daily releases. In each, the operator's only actions are the
pushes they received and the merge, and the run page's final state matches
GitHub and npm in every step.

## Open questions

1. **How does Bootstrap authenticate a new package's first publish?** npm is
   restricting 2FA-bypass tokens. The options are one push-approved approval per
   new package, or a granular token scoped to first publishes. Recommendation:
   push-approved approvals, since new packages arrive a few times a week.
   Deferred to `bootstrap-publishes-without-interactive-2fa`.
2. **Do `rc` snapshots need cleaning up on npm?** They are immutable but
   harmless behind a dist-tag nobody installs by default. Recommendation:
   leave them. Deferred to `trailmap-pr-opens-with-the-release-pr`.

## Changelog

- 2026-12-12: initial RFC, from observing the v0.1.0-alpha0.11 release
  (trails#11360) end to end.
