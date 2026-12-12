---
rfc: "0378-release-experience"
title: "A daily trails release that tells its operator what it needs, and when"
status: active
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
  - rc-consumer
related-rfcs:
  - "0136-trailmap"
  - "0061-ci-failures"
---

# RFC 0378 — A daily trails release that tells its operator what it needs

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
- **trailmap learns of a release only after it is immutable.** Bumping
  trailmap to alpha0.11 by hand failed its typecheck: the new tse compiler
  emits `let _tseQ0;`, which is an implicit `any` under `noImplicitAny`. trails'
  own tests did not catch it. The version was already on npm, so the fix needs
  another release.

## Prior work

This builds on two done stories in 0136-trailmap: `trailmap-releases-dashboard`
(the `/releases` pages) and `ringo-release-runner` (btwebooks
`webhook/releases.go`, the runner script). It also builds on `/push-test` and
the VAPID pair that `bump-trailmap-to-the-alpha-that-publishes-web-push`
brought. 0061-ci-failures' `release-bootstrap-npm-trust-asks-yes-no` and
`release-registry-check-races-npm-propagation` are the CI-side release fixes,
and this RFC does not repeat them.

**trailmap's `rails/` twin.** trailmap carries the same site written in Rails
8.0.2 under `rails/`. Its CLAUDE.md requires every page, verb or model change
to land in both apps in the same PR, with differences recorded in
`rails/DEVIATIONS.md`. That is why the trailmap stories say "both apps".

**Where each story lands.**

- `release-*` stories: trailmap and its twin.
- `ringo-*` and `bootstrap-*` stories: ringo, in btwebooks.
- `trails-release-branch-publishes-rc-snapshots`: trails' release workflows.

## Design

**Run page (trailmap), cluster `run-page`.** ringo's marker names become the
vocabulary, and trailmap draws steps in the order their start markers appear in
the log, so the two cannot drift. A failed step fails the run. The PR, tag and
release.yml links appear once they exist, the clock ticks, and times are UTC.
Once the runner has stopped watching, Tag and Publish fall back to GitHub's own
state for the merge commit.

**Runner (ringo), cluster `ringo-runner`.** Red checks spawn an agent on
`release/v<v>`, and the run keeps watching. The exception is a failure `main`
shares, matched by check name against `main`'s latest completed run. That one
belongs to the central CI fixer, and the run waits for `main` for up to 4
hours, then fails and frees the next day's run.

**Daily release (ringo).** A cron runs at 18:00 America/New_York. It skips the
day, with a recorded reason, when there are no commits since the last tag, when
`main` CI is red, or when a run is in flight. The version is the next alpha.

**Push, cluster `release-push`.** ringo and trailmap share a dokku host. The
runner scans its log and posts `npm-auth` and `ready-to-merge` events to a
trailmap endpoint reachable only from that host. The operator subscribes from
`/releases`. "Approve npm publish" opens the link, and "Ready to merge" opens
the PR. Bootstrap asks for one approval per new package by push, retries an
expired one once, and configures trusted publishing right after, so each
package needs an approval only on its first release.

**trailmap as the release's smoke test, cluster `rc-consumer`.** trailmap is
the first real trails app, so it is part of verifying every release:

1. Once Bootstrap has run, CI on the release branch publishes every package as
   `<v>-rc.<sha7>` under the `rc` dist-tag. This uses trusted publishing, which
   Bootstrap has just made possible for the new packages.
2. ringo opens trailmap's version-only bump PR pinned to that rc. The PR
   includes the OpenAPI regen, and a schema loss blocks the release as a trails
   fix.
3. The trails and trailmap CIs run side by side. Ready-to-merge waits for both.
   A red trailmap check spawns an agent, whose prompt says to fix trails on the
   release branch.
4. After Publish, ringo re-pins the bump PR to `<v>` and marks it ready. A
   re-push re-pins it to the new rc. A release PR that closes unmerged, or a
   failed run, closes the bump PR. A skipped day opens nothing.

## Non-goals

- **Auto-merging the release PR:** the merge stays the operator's daily act,
  for now.
- **The remote-firefox driver losing its session mid-release:** that was a
  tool used for the observation, not part of the release, so it belongs to the
  driver's own repo.
- **A standing trailmap canary workflow:** the operator has declined a canary
  workflow in trailmap. The rc bump PR is not one. It exists only while a
  release is in flight, and closes or merges with it.

## Alternatives considered

- **Keep trailmap's fixed step list and rename ringo's markers to match:**
  this keeps two lists that will drift again. Rendering from the log does not.
- **Bump trailmap only after publish:** a consumer break is then found once
  the version is immutable on npm, which is exactly what happened with
  alpha0.11.
- **Install trailmap from release-PR tarballs (CI artifacts):** artifacts need
  a GitHub token to download, and pnpm's lockfile would then pin expiring URLs.
- **Push from ringo directly:** trailmap already holds the VAPID pair and a
  working `/push-test`. A second sender would need its own pair and its own
  subscriptions.

## Rollout

1. `release-run-page-follows-ringo-markers`,
   `release-times-labelled-utc-are-utc`, `release-run-fails-with-its-step`
2. `ringo-release-red-checks-spawn-an-agent`,
   `release-run-page-reads-github-after-merge`
3. `release-push-subscriptions`, `ringo-release-posts-operator-events`,
   `bootstrap-publishes-without-interactive-2fa`
4. `trails-release-branch-publishes-rc-snapshots`,
   `ringo-release-opens-trailmap-rc-bump`, `ringo-release-repins-trailmap-bump`
5. `ringo-daily-release`, `release-dialog-shows-what-ships`

## Verification

Seven consecutive scheduled runs. Each is either skipped, with its reason
recorded on ringo's crons page, or completed with the operator acting only on
the pushes they received and on the merge. The operator checks each completed
run's page against `gh run list` and `npm view @blazetrails/<pkg> dist-tags`.
Every step's state, and the trailmap bump PR's state, must match.

## Open questions

1. **How does Bootstrap authenticate a new package's first publish?**
   Resolved: one approval per new package, sent as a push. npm is restricting
   2FA-bypass tokens, and new packages arrive a few times a week. Trusted
   publishing takes over from then on. Implemented by
   `bootstrap-publishes-without-interactive-2fa`.
2. **Do `rc` snapshots need cleaning up on npm?** Deferred. They are immutable
   but harmless behind a dist-tag nobody installs by default. Revisit if the
   package pages get noisy. `ringo-release-opens-trailmap-rc-bump` records each
   superseded one.

## Changelog

- 2026-12-12: initial RFC, written after observing the v0.1.0-alpha0.11
  release (trails#11360) end to end on 2026-12-11.
- 2026-12-12: review. Added trailmap as the release's smoke test (`rc-consumer`
  cluster, split into three stories), resolved the Bootstrap approval
  question, bounded the red-`main` wait, named the cron's zone, and restated
  Verification over scheduled runs.
