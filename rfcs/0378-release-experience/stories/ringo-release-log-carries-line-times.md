---
title: "ringo-release-log-carries-line-times"
status: in-progress
updated: 2026-12-19
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 60
pr: trails#11578
claim: "2026-12-19T18:05:57Z"
assignee: "release-steps-carry-time-and-ringo-trims-the-run"
blocked-by: null
closed-reason: null
---

**Repo:** btwebooks (ringo), then trailmap.

## Context

The release run page's npm banner (trailmap#280, `app/models/release.ts` `npmPrompt`, `app/controllers/releases-controller.ts` `seenAt`) can only say when trailmap _first saw_ an npm login or 2FA link. ringo's pane log carries no times, so the page can't say when npm issued the link, or count down to its ~5-minute expiry. A page opened 20 minutes into a step shows "first seen 0s ago", and a restart resets every clock.

trails' `scripts/release/bootstrap-packages.sh` `with_approval` knows the issue time (`issued=$(date -u +%H:%M)`), but only prints it when the second attempt fails.

## Acceptance criteria

- ringo's release log carries a time for each line, or at least for each `::release-step` marker and each npm link: a prefix, or a `::release-time <iso>` marker.
- trailmap's run page shows when each npm link was issued, with a countdown to npm's ~5-minute expiry, and each step's real elapsed time, all read from the log.
- "first seen" stays only as the fallback for a log without times.
